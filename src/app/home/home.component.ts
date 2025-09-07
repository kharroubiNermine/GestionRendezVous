import { Component,OnInit } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
constructor(){}
ngOnInit():void{
  document.querySelectorAll('[id^="question"]').forEach((button) => {
    button.addEventListener('click', () => {
      const id = button.id.replace('question', '');
      const answer = document.getElementById(`answer${id}`);
      const arrow = document.getElementById(`arrow${id}`);
      const isOpen = button.getAttribute('data-state') === 'open';

      // Toggle state
      button.setAttribute('data-state', isOpen ? 'closed' : 'open');
      answer?.classList.toggle('hidden', isOpen);
      if (arrow) arrow.style.transform = isOpen ? 'rotate(0deg)' : 'rotate(180deg)';
    });
  });
}
}

