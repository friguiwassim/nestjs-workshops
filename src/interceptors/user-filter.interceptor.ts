import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable()
export class UserFilterInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {  // ← Ajouter <any>
    const request = context.switchToHttp().getRequest();
    const role = request.user?.role;

    return next.handle().pipe(
      map((data) => {
        // Si c'est un tableau d'utilisateurs
        if (Array.isArray(data)) {
          return data.map(user => this.filterUser(user, role));
        }
        // Si c'est un seul utilisateur
        return this.filterUser(data, role);
      }),
    );
  }

  private filterUser(data: any, role: string) {
    if (role === 'admin') {
      return {
        id: data.id,
        email: data.email,
        role: data.role,
        active: data.active,
        createdAt: data.createdAt,
        updatedAt: data.updatedAt,
      };
    } else if (role === 'client') {
      return {
        id: data.id,
        email: data.email,
      };
    }
    return data;
  }
}