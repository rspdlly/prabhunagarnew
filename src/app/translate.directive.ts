import { Directive, ElementRef, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { LanguageService } from './language.service';
import { TranslationService } from './translation.service';

interface TextItem {
  node: Text;
  originalText: string;
}

@Directive({
  selector: '[appTranslate]',
  standalone: true
})
export class TranslateDirective implements OnInit, OnDestroy {
  private readonly textItems = new Map<Text, TextItem>();
  private readonly attributeItems = new Map<HTMLElement, Map<string, string>>();
  private subscription?: Subscription;
  private mutationObserver?: MutationObserver;
  private currentLanguage: 'te' | 'en' | 'hi' = 'te';
  private translationRequest = 0;

  constructor(
    private readonly elementRef: ElementRef<HTMLElement>,
    private readonly languageService: LanguageService,
    private readonly translationService: TranslationService
  ) {}

  ngOnInit(): void {
    this.collectTextItems(this.elementRef.nativeElement);
    this.currentLanguage = this.languageService.currentLanguage;

    this.mutationObserver = new MutationObserver(records => {
      let foundNewContent = false;

      for (const record of records) {
        for (const removedNode of Array.from(record.removedNodes)) {
          this.forgetNode(removedNode);
        }

        for (const addedNode of Array.from(record.addedNodes)) {
          foundNewContent = this.collectNode(addedNode) || foundNewContent;
        }
      }

      if (foundNewContent) {
        void this.applyLanguage(this.currentLanguage);
      }
    });
    this.mutationObserver.observe(this.elementRef.nativeElement, {
      childList: true,
      subtree: true
    });

    this.subscription = this.languageService.language$.subscribe(language => {
      this.currentLanguage = language;
      void this.applyLanguage(language);
    });
  }

  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
    this.mutationObserver?.disconnect();
  }

  private collectTextItems(element: HTMLElement): void {
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
    let currentNode = walker.nextNode();

    while (currentNode) {
      this.collectTextNode(currentNode as Text);
      currentNode = walker.nextNode();
    }

    this.collectAttributes(element);
    const translatableElements = element.querySelectorAll<HTMLElement>(
      '[placeholder], [title], [aria-label]'
    );

    for (const translatableElement of Array.from(translatableElements)) {
      this.collectAttributes(translatableElement);
    }
  }

  private collectNode(node: Node): boolean {
    if (node.nodeType === Node.TEXT_NODE) {
      return this.collectTextNode(node as Text);
    }

    if (node instanceof HTMLElement) {
      const previousTextCount = this.textItems.size;
      const previousAttributeCount = this.attributeItems.size;
      this.collectTextItems(node);
      return this.textItems.size > previousTextCount
        || this.attributeItems.size > previousAttributeCount;
    }

    return false;
  }

  private forgetNode(node: Node): void {
    if (node.nodeType === Node.TEXT_NODE) {
      this.textItems.delete(node as Text);
      return;
    }

    if (node instanceof HTMLElement) {
      const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
      let textNode = walker.nextNode();
      while (textNode) {
        this.textItems.delete(textNode as Text);
        textNode = walker.nextNode();
      }

      this.attributeItems.delete(node);
      for (const element of Array.from(node.querySelectorAll<HTMLElement>('*'))) {
        this.attributeItems.delete(element);
      }
    }
  }

  private collectTextNode(textNode: Text): boolean {
    const originalText = textNode.textContent?.trim() ?? '';
    const parentElement = textNode.parentElement;

    if (
      !originalText
      || !parentElement
      || parentElement.closest('[data-no-translate]')
      || ['SCRIPT', 'STYLE', 'OPTION', 'SELECT', 'TEXTAREA'].includes(parentElement.tagName)
      || this.textItems.has(textNode)
    ) {
      return false;
    }

    this.textItems.set(textNode, { node: textNode, originalText });
    return true;
  }

  private collectAttributes(element: HTMLElement): void {
    if (this.attributeItems.has(element)) {
      return;
    }

    const attributes = new Map<string, string>();
    for (const attributeName of ['placeholder', 'title', 'aria-label']) {
      const attributeValue = element.getAttribute(attributeName)?.trim();
      if (attributeValue) {
        attributes.set(attributeName, attributeValue);
      }
    }

    if (attributes.size) {
      this.attributeItems.set(element, attributes);
    }
  }

  private async applyLanguage(language: 'te' | 'en' | 'hi'): Promise<void> {
    const requestNumber = ++this.translationRequest;
    const textItems = [...this.textItems.values()];
    const textValues = textItems.map(item => item.originalText);
    const translatedTexts = await this.translationService.translateMany(textValues, language);

    if (requestNumber !== this.translationRequest) {
      return;
    }

    textItems.forEach((item, index) => {
      item.node.textContent = translatedTexts[index] ?? item.originalText;
    });

    const attributeValues = [...this.attributeItems.values()]
      .flatMap(attributes => [...attributes.values()]);
    const translatedAttributes = await this.translationService.translateMany(
      attributeValues,
      language
    );

    if (requestNumber !== this.translationRequest) {
      return;
    }

    let attributeIndex = 0;
    for (const [element, attributes] of this.attributeItems) {
      for (const [attributeName, originalValue] of attributes) {
        element.setAttribute(
          attributeName,
          translatedAttributes[attributeIndex++] ?? originalValue
        );
      }
    }
  }
}
