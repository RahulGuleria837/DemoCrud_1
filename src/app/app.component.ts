import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UserService } from './user.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,FormsModule,CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'demoCrud';

 users:any[] = [];
 newuser:any = {id:0, name:'', email:''};
 editMode: boolean = false;

 constructor(private UserService:UserService){this.users = this.UserService.getUsers()}


 addUser()
 {
  if(this.newuser.name && this.newuser.email)
  {
    if(this.editMode)
    {
      this.UserService.updateUser({...this.newuser})
    }
    else{
      this.UserService.addUsers({...this.newuser});
      this.UserService.getUsers();
      
    }
  }
 }

 editUser(user:any)
 {
  this.newuser = {...user};
  this.editMode = true;
 }

 deleteUser(id:number)
 {
  this.UserService.deleteUser(id);
  this.users = this.UserService.getUsers();
 }
}
