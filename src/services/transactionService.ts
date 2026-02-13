import { db } from "@/lib/firebase/config";
import { 
  collection, 
  addDoc, 
  query, 
  where, 
  onSnapshot, 
  orderBy, 
  Timestamp,
  getDocs
} from "firebase/firestore";

export interface Transaction {
  id?: string;
  name: string;
  amount: number;
  category: string;
  date: string; // ISO string
  userId: string;
  createdAt: string;
}

export const addTransaction = async (
  userId: string,
  transactionData: Omit<Transaction, "id" | "userId" | "createdAt">
): Promise<string | null> => {
  if (!db) return null;

  try {
    const docRef = await addDoc(collection(db, "users", userId, "transactions"), {
      ...transactionData,
      userId,
      createdAt: new Date().toISOString()
    });
    return docRef.id;
  } catch (error) {
    console.error("Error adding transaction:", error);
    return null;
  }
};

export const subscribeToTransactions = (
  userId: string,
  callback: (transactions: Transaction[]) => void,
  month?: number,
  year?: number
) => {
  if (!db) return () => {};

  let q = query(
    collection(db, "users", userId, "transactions"),
    orderBy("date", "desc")
  );

  // Filter by month/year if provided
  if (month !== undefined && year !== undefined) {
    // Construct start and end dates for the query
    // distinct month (0-indexed in JS Date, but presumably 1-indexed from args if following budgetService)
    // Let's assume 1-indexed month for consistency with budgetService
    const startDate = new Date(year, month - 1, 1).toISOString();
    const endDate = new Date(year, month, 0, 23, 59, 59).toISOString(); // Last day of the month

    // Note: Filtering by string ISO date works if format is consistent YYYY-MM-DDTHH:mm:ss.sssZ
    // Ideally we should use where clauses.
    // However, string comparison for date ranges can be tricky if not strictly ISO.
    // For simplicity with "date" field being ISO string:
    q = query(
      collection(db, "users", userId, "transactions"),
      where("date", ">=", startDate),
      where("date", "<=", endDate),
      orderBy("date", "desc")
    );
  }

  const unsubscribe = onSnapshot(q, (snapshot) => {
    const transactions: Transaction[] = [];
    snapshot.forEach((doc) => {
      transactions.push({ id: doc.id, ...doc.data() } as Transaction);
    });
    callback(transactions);
  });

  return unsubscribe;
};

export const getTransactions = async (
  userId: string,
  month?: number,
  year?: number
): Promise<Transaction[]> => {
    if (!db) return [];
    
    let q = query(
        collection(db, "users", userId, "transactions"),
        orderBy("date", "desc")
      );
    
      if (month !== undefined && year !== undefined) {
        const startDate = new Date(year, month - 1, 1).toISOString();
        const endDate = new Date(year, month, 0, 23, 59, 59).toISOString();
        
        q = query(
          collection(db, "users", userId, "transactions"),
          where("date", ">=", startDate),
          where("date", "<=", endDate),
          orderBy("date", "desc")
        );
      }

    try {
        const querySnapshot = await getDocs(q);
        const transactions: Transaction[] = [];
        querySnapshot.forEach((doc) => {
            transactions.push({ id: doc.id, ...doc.data() } as Transaction);
        });
        return transactions;
    } catch (error) {
        console.error("Error fetching transactions:", error);
        return [];
    }
}
