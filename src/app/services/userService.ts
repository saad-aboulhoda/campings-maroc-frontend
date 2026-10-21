import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { config } from '../config';
import { UserCreate } from '../types/requests/user/UserCreate';
import { UserUpdate } from '../types/requests/user/UserUpdate';
import { User } from '../types/responses/data/user/User';
import { Result } from '../types/responses/system/Result';

@Injectable({ providedIn: 'root' })
export class UserService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${config.api.baseUrl}/users`;

  register(item: UserCreate) {
    return this.http.post<Result<User>>(this.baseUrl, item);
  }

  me() {
    return this.http.get<Result<User>>(`${this.baseUrl}/me`);
  }

  update(item: UserUpdate) {
    return this.http.put<Result<User>>(`${this.baseUrl}/me`, item);
  }

  becomeHost() {
    return this.http.post<Result<null>>(`${this.baseUrl}/me/host`, null);
  }
}
