import { initializeApp } from 'firebase/app';
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  query,
  where,
  orderBy,
  limit,
  doc,
  getDocFromServer,
} from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import firebaseConfig from '../../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);

export { collection, addDoc, getDocs, query, where, orderBy, limit, doc, getDocFromServer };

async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}
testConnection();

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
  };
}

export function formatFirestoreErrorMessage(error: unknown): string {
  const raw = error instanceof Error ? error.message : String(error);
  const code = (error as { code?: string } | null)?.code || '';
  const combined = `${code} ${raw}`.toLowerCase();

  if (combined.includes('quota exceeded')) {
    return 'Cơ sở dữ liệu đã vượt giới hạn lượt dùng miễn phí hôm nay (sẽ đặt lại vào ngày mai).';
  }
  if (combined.includes('permission-denied') || combined.includes('missing or insufficient permissions')) {
    return 'Thiếu quyền ghi/đọc dữ liệu Firestore (permission-denied). Vui lòng kiểm tra Firestore Rules.';
  }
  if (combined.includes('failed-precondition') || combined.includes('requires an index')) {
    return 'Thiếu chỉ mục truy vấn Firestore (failed-precondition).';
  }
  if (combined.includes('the client is offline') || combined.includes('unavailable') || combined.includes('network')) {
    return 'Mất kết nối tới máy chủ Firestore. Vui lòng kiểm tra mạng và thử lại.';
  }
  return raw || 'Lỗi không xác định khi kết nối Firestore.';
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid || null,
      email: auth.currentUser?.email || null,
      emailVerified: auth.currentUser?.emailVerified || null,
      isAnonymous: auth.currentUser?.isAnonymous || null,
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}
