import { BrowserRouter, Navigate, Outlet, Route, Routes } from "react-router";
import { BottomNav } from "./components/BottomNav";
import { HomeScreen } from "./screens/HomeScreen";
import { LessonScreen } from "./screens/LessonScreen";
import { SettingsScreen } from "./screens/SettingsScreen";
import { TableScreen } from "./screens/TableScreen";

function TabsLayout() {
  return (
    <>
      <Outlet />
      <BottomNav />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<TabsLayout />}>
          <Route index element={<HomeScreen />} />
          <Route path="table" element={<TableScreen />} />
          <Route path="settings" element={<SettingsScreen />} />
        </Route>
        <Route path="lesson/:lessonId" element={<LessonScreen mode="lesson" />} />
        <Route path="review" element={<LessonScreen mode="review" />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
