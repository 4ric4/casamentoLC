import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  getFirestore,
  orderBy,
  query,
  serverTimestamp,
} from 'firebase/firestore/lite'
import { firebaseApp } from './client.js'

export const db = firebaseApp ? getFirestore(firebaseApp) : null

export async function saveRsvp({ name, secondName, whatsapp, notes, invitationType, childrenCount }) {
  return addDoc(collection(db, 'rsvps'), {
    name,
    secondName,
    whatsapp,
    notes,
    invitationType,
    childrenCount,
    createdAt: serverTimestamp(),
  })
}

export async function fetchRsvps() {
  const rsvpsQuery = query(collection(db, 'rsvps'), orderBy('createdAt', 'desc'))
  const snapshot = await getDocs(rsvpsQuery)
  return snapshot.docs.map((entry) => ({ id: entry.id, ...entry.data() }))
}

export async function deleteRsvp(id) {
  return deleteDoc(doc(db, 'rsvps', id))
}
