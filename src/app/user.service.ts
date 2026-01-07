import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor() { }

  users:any[] =[
   { id:1,name:'Rahul',email:'rahul@gmail.com'},
   { id:2,name:'Sandeep',email:'sandeep@gmail.com'}
  ]

  getUsers(){
    return this.users;
  }

  addUsers(user:any)
  {
    user.id = this.users.length + 1
    this.users.push(user);
  }

  updateUser(user:any)
  {
    const index = this.users.findIndex(u => u.id === user.id);
    if(index !== -1) this.users[index] = user;
  }

deleteUser(id:number)
{
  this.users = this.users.filter(u => u.id !== id);
}

}
