import { Redirect } from 'expo-router';
import { useSession } from '../context/SessionContext';

export default function Index() {
  const { user } = useSession();
  return <Redirect href={user ? '/home' : '/login'} />;
}
