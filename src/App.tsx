import {AppShell} from './app/AppShell';
import {QuestProvider} from './app/QuestContext';

export default function App() {
  return (
    <QuestProvider>
      <AppShell />
    </QuestProvider>
  );
}
