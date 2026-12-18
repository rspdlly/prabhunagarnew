import { Injectable } from '@angular/core';
import { translations } from './translations';

export type TranslationLanguage = 'te' | 'en' | 'hi';

interface TranslationPart {
  originalIndex: number;
  partIndex: number;
  partCount: number;
  text: string;
}

@Injectable({ providedIn: 'root' })
export class TranslationService {
  private readonly cache = new Map<string, string>();
  private readonly maxPartLength = 350;
  private readonly maxEncodedBatchLength = 4500;

  async translateMany(
    texts: string[],
    language: TranslationLanguage
  ): Promise<string[]> {
    if (language === 'te') {
      return texts;
    }

    const result = [...texts];
    const pendingParts: TranslationPart[] = [];
    const partCounts = new Map<number, number>();

    texts.forEach((text, index) => {
      const normalizedText = text.replace(/\s+/g, ' ').trim();
      const manualTranslation = translations[normalizedText]?.[language];
      if (manualTranslation !== undefined) {
        result[index] = manualTranslation;
        return;
      }

      const cacheKey = `${language}:${text}`;
      const cachedText = this.cache.get(cacheKey);

      if (cachedText !== undefined) {
        result[index] = cachedText;
      } else if (text.trim()) {
        const parts = this.splitText(text);
        partCounts.set(index, parts.length);
        parts.forEach((part, partIndex) => {
          pendingParts.push({
            originalIndex: index,
            partIndex,
            partCount: parts.length,
            text: part
          });
        });
      }
    });

    if (!pendingParts.length) {
      return result;
    }

    const batches = this.createBatches(pendingParts);
    const concurrentBatches = 4;
    const translatedParts = new Map<number, string[]>();

    for (let start = 0; start < batches.length; start += concurrentBatches) {
      const batchPromises: Array<Promise<void>> = [];

      for (let batchNumber = start; batchNumber < Math.min(start + concurrentBatches, batches.length); batchNumber++) {
        const batch = batches[batchNumber];

        batchPromises.push(
          this.translateBatch(batch.map(part => part.text), language)
            .then(translatedBatch => {
              translatedBatch.forEach((translatedText, batchIndex) => {
                const part = batch[batchIndex];
                if (translatedText === undefined) {
                  return;
                }

                const parts = translatedParts.get(part.originalIndex)
                  ?? new Array(part.partCount);
                parts[part.partIndex] = translatedText;
                translatedParts.set(part.originalIndex, parts);
              });
            })
            .catch(error => {
              console.error(`Unable to translate page content batch ${batchNumber + 1}`, error);
            })
        );
      }

      await Promise.all(batchPromises);
    }

    for (const [originalIndex, translatedTextParts] of translatedParts) {
      if (translatedTextParts.filter(part => part !== undefined).length === partCounts.get(originalIndex)) {
        const translatedText = translatedTextParts.join(' ');
        result[originalIndex] = translatedText;
        this.cache.set(`${language}:${texts[originalIndex]}`, translatedText);
      }
    }

    return result;
  }

  private splitText(text: string): string[] {
    const remaining = text.trim();
    if (remaining.length <= this.maxPartLength) {
      return [remaining];
    }

    const parts: string[] = [];
    let rest = remaining;

    while (rest.length > this.maxPartLength) {
      let splitAt = rest.lastIndexOf(' ', this.maxPartLength);
      if (splitAt < this.maxPartLength / 2) {
        splitAt = this.maxPartLength;
      }

      parts.push(rest.slice(0, splitAt).trim());
      rest = rest.slice(splitAt).trim();
    }

    if (rest) {
      parts.push(rest);
    }

    return parts;
  }

  private createBatches(parts: TranslationPart[]): TranslationPart[][] {
    const batches: TranslationPart[][] = [];
    let batch: TranslationPart[] = [];
    let encodedLength = 0;

    for (const part of parts) {
      const partLength = encodeURIComponent(part.text).length;
      const separatorLength = batch.length ? 3 : 0;

      if (
        batch.length
        && (batch.length >= 20 || encodedLength + separatorLength + partLength > this.maxEncodedBatchLength)
      ) {
        batches.push(batch);
        batch = [];
        encodedLength = 0;
      }

      encodedLength += (batch.length ? 3 : 0) + partLength;
      batch.push(part);
    }

    if (batch.length) {
      batches.push(batch);
    }

    return batches;
  }

  private async translateBatch(
    texts: string[],
    language: TranslationLanguage
  ): Promise<string[]> {
    const query = texts.join('\n');
    const url = new URL('https://translate.googleapis.com/translate_a/single');
    url.searchParams.set('client', 'gtx');
    url.searchParams.set('sl', 'te');
    url.searchParams.set('tl', language);
    url.searchParams.set('dt', 't');
    url.searchParams.set('q', query);

    const response = await fetch(url.toString());
    if (!response.ok) {
      throw new Error(`Translation request failed with status ${response.status}`);
    }

    const data = await response.json() as Array<Array<Array<unknown>>>;
    const translatedText = (data[0] ?? [])
      .map(segment => String(segment[0] ?? ''))
      .join('');

    return translatedText.split('\n').map(text => text.trim());
  }
}
