import { AxiosError } from 'axios';
import { User } from '@shared/user';
import { defineAction } from '@store/utils';

export class ProfileActions {
  public static refreshProfile = defineAction(
    '[Profile] Refresh Profile'
  );

  public static refreshProfileSuccess = defineAction<User>(
    '[Profile] Refresh Profile Success'
  );

  public static refreshProfileFailure = defineAction<AxiosError>(
    '[Profile] Refresh Profile Failure'
  );

  public static getLocation = defineAction(
    '[Profile] Get Location'
  );

  public static getLocationSuccess = defineAction<Partial<GeolocationCoordinates>>(
    '[Profile] Get Location Success'
  );

  public static getLocationFailure = defineAction(
    '[Profile] Get Location Failure'
  );

  public static clearProfile = defineAction(
    '[Profile] Clear profile'
  );
}
