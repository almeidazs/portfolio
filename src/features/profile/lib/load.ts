import 'server-only';
import { profile as rawProfile } from '@content/profile';

import type { Profile } from '@/types/profile';

import { profileSchema } from '../schema';

const profile: Profile = profileSchema.parse(rawProfile);

export const getProfile = (): Profile => profile;
