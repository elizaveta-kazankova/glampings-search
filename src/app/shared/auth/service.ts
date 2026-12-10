import { instanceToPlain, plainToInstance } from 'class-transformer';
import { Observable } from 'rxjs';
import { map, share, tap } from 'rxjs/operators';
import { configuration } from '@configuration';
import { apiService } from '@shared/api';
import { AuthCredentials, AuthResponse } from './models';

class AuthService {
  private tokenRefresh$?: Observable<string> | null;

  public authorize(credentials: AuthCredentials): Observable<AuthResponse> {
    const request = new AuthCredentials(credentials);

    return apiService
      .post('login', instanceToPlain(request))
      .pipe(map((response) => plainToInstance(AuthResponse, response)));
  }

  public unauthorize(): Observable<void> {
    return apiService.post('auth/logout');
  }

  public refreshToken(remember?: boolean): Observable<string | undefined> {
    if (!this.tokenRefresh$) {
      this.tokenRefresh$ = apiService
        .get(configuration.api.refreshTokenEndpoint, { remember: remember ? 1 : 0 }, { fullResponse: true })
        .pipe(
          share(),
          map((response) => {
            const authorizationHeader: string | undefined = response.headers?.authorization;

            return authorizationHeader?.split(' ')?.[1] as string;
          }),
          tap(() => {
            this.tokenRefresh$ = null;
          })
        );
    }

    return this.tokenRefresh$;
  }
}

export const authService = new AuthService();
