import { createContext } from 'react';
import * as AuthTypes from '../types/authFlow.types';

const UserContext = createContext<AuthTypes.AuthContextType | undefined>(undefined);

export default UserContext;
