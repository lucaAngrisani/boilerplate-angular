import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UserFormComponent } from './user-form.component';

describe('UserFormComponent', () => {
  let fixture: ComponentFixture<UserFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserFormComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(UserFormComponent);
    fixture.detectChanges();
  });

  it('renders the initial user and adds and removes user forms', () => {
    expect(fixture.nativeElement.querySelectorAll('input')).toHaveLength(7);
    const firstName = fixture.nativeElement.querySelector(
      'input[title="firstName"]',
    ) as HTMLInputElement;
    expect(firstName.value).toBe('John');

    const addButton = findButton('Add user');
    expect(addButton).toBeDefined();
    addButton?.click();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('input')).toHaveLength(14);

    const deleteButton = findButton('Delete user');
    expect(deleteButton).toBeDefined();
    deleteButton?.click();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('input')).toHaveLength(7);
  });

  function findButton(label: string): HTMLButtonElement | undefined {
    const buttons = fixture.nativeElement.querySelectorAll(
      'button',
    ) as NodeListOf<HTMLButtonElement>;
    return Array.from(buttons).find((button) => button.textContent?.trim() === label);
  }
});
