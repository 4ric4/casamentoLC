import { getAuth } from 'firebase/auth'
import { firebaseApp } from './client.js'

export const auth = firebaseApp ? getAuth(firebaseApp) : null
