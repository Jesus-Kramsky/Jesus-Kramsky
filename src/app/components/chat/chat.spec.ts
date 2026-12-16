import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideTranslateService } from '@ngx-translate/core';

import { Chat } from './chat';

describe('Chat', () => {
  let component: Chat;
  let fixture: ComponentFixture<Chat>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Chat],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideTranslateService()],
    }).compileComponents();

    fixture = TestBed.createComponent(Chat);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('disables sending and shows the typing indicator while waiting for a response', () => {
    fixture.detectChanges();
    component.sendMessage('Hello');
    fixture.detectChanges();

    const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    const httpTesting = TestBed.inject(HttpTestingController);

    expect(button.disabled).toBe(true);
    expect(fixture.nativeElement.querySelector('.typing-indicator')).toBeTruthy();

    httpTesting.expectOne('https://jesus-kramsky-my-personal-chat.vercel.app/api/chat').flush({
      response: 'Hi there',
    });
    fixture.detectChanges();

    expect(button.disabled).toBe(false);
    expect(fixture.nativeElement.querySelector('.typing-indicator')).toBeNull();
  });
});
