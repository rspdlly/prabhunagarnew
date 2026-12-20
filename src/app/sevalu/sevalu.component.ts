import { Component, OnDestroy, OnInit } from '@angular/core';
import { initializeApp } from 'firebase/app';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  Firestore,
  getFirestore,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  Timestamp,
  Unsubscribe
} from 'firebase/firestore';
import { firebaseConfig } from '../../firebase-config';
import { LanguageService } from '../language.service';

interface Comment {
  id: string;
  name: string;
  text: string;
  date: Date;
}

@Component({
    selector: 'app-sevalu',
    templateUrl: './sevalu.component.html',
    styleUrls: ['./sevalu.component.css'],
    standalone: false
})
export class SevaluComponent implements OnInit, OnDestroy {
  comments: Comment[] = [];
  commentError = '';
  isSubmitting = false;

  newComment = {
    name: '',
    text: ''
  };

  private readonly firestore: Firestore;
  private unsubscribeComments?: Unsubscribe;

  constructor(readonly languageService: LanguageService) {
    const app = initializeApp(firebaseConfig);
    this.firestore = getFirestore(app);
  }

  get badamiPlaceName(): string {
    return this.languageService.currentLanguage === 'te'
      ? 'బాదామి'
      : this.languageService.currentLanguage === 'hi'
        ? 'बादामी'
        : 'Badami';
  }

  get ettipotalaPlaceName(): string {
    return this.languageService.currentLanguage === 'te'
      ? 'ఎత్తిపోతల'
      : this.languageService.currentLanguage === 'hi'
        ? 'एत्तिपोतल'
        : 'Ettipotala';
  }

  get yanagondiPlaceName(): string {
    return this.languageService.currentLanguage === 'te'
      ? 'యానగొంది'
      : this.languageService.currentLanguage === 'hi'
        ? 'यानगोंडी'
        : 'Yanagondi';
  }

  get submitCommentLabel(): string {
    if (this.isSubmitting) {
      return this.languageService.currentLanguage === 'en'
        ? 'Submitting...'
        : this.languageService.currentLanguage === 'hi'
          ? 'टिप्पणी भेज रहे हैं...'
          : 'జోడిస్తున్నాము...';
    }

    return this.languageService.currentLanguage === 'en'
      ? 'Submit Comment'
      : this.languageService.currentLanguage === 'hi'
        ? 'टिप्पणी भेजें'
        : 'అభిప్రాయం జోడించండి';
  }

  ngOnInit(): void {
    this.listenForComments();
  }

  ngOnDestroy(): void {
    this.unsubscribeComments?.();
  }

  async addComment(): Promise<void> {
    const name = this.newComment.name.trim();
    const text = this.newComment.text.trim();

    if (!name || !text || this.isSubmitting) {
      return;
    }

    this.isSubmitting = true;
    this.commentError = '';

    try {
      await addDoc(collection(this.firestore, 'sevalu-comments'), {
        name,
        text,
        date: serverTimestamp()
      });

      this.newComment = {
        name: '',
        text: ''
      };
    } catch (error) {
      console.error('Unable to add comment', error);
      this.commentError = 'అభిప్రాయాన్ని జోడించలేకపోయాము. దయచేసి మళ్లీ ప్రయత్నించండి.';
    } finally {
      this.isSubmitting = false;
    }
  }

  async removeComment(commentId: string): Promise<void> {
    this.commentError = '';

    try {
      await deleteDoc(doc(this.firestore, 'sevalu-comments', commentId));
    } catch (error) {
      console.error('Unable to delete comment', error);
      this.commentError = 'అభిప్రాయాన్ని తొలగించలేకపోయాము. దయచేసి మళ్లీ ప్రయత్నించండి.';
    }
  }

  private listenForComments(): void {
    const commentsQuery = query(
      collection(this.firestore, 'sevalu-comments'),
      orderBy('date', 'desc')
    );

    this.unsubscribeComments = onSnapshot(
      commentsQuery,
      snapshot => {
        this.comments = snapshot.docs.map(commentDocument => {
          const data = commentDocument.data();
          const date = data['date'] instanceof Timestamp
            ? data['date'].toDate()
            : new Date();

          return {
            id: commentDocument.id,
            name: String(data['name']),
            text: String(data['text']),
            date
          };
        });
        this.commentError = '';
      },
      error => {
        console.error('Unable to load comments', error);
        this.commentError = 'అభిప్రాయాలను లోడ్ చేయలేకపోయాము. దయచేసి మళ్లీ ప్రయత్నించండి.';
      }
    );
  }
}
