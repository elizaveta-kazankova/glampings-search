import { Expose, Type } from 'class-transformer';
import { BaseEntity } from '@shared/base-entity';
import { Media } from '@shared/media';

export class PropertyType extends BaseEntity<number> {
  @Expose()
  public name: string;

  @Expose()
  @Type(() => Media)
  public icon: Media;

  constructor(model: Partial<PropertyType>) {
    super(model);
    Object.assign(this, model);
  }
}
