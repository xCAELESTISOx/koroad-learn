import { useLayoutEffect } from "react";
import { useLocation } from "./lib/router";
import { BankScreen, MistakesScreen } from "./screens/Bank";
import { CourseScreen } from "./screens/Course";
import { ExamRunScreen, ExamScreen } from "./screens/Exam";
import { LessonScreen } from "./screens/Lesson";
import { ProgressScreen, SourceScreen } from "./screens/Progress";
import { StudyScreen } from "./screens/Study";
import { TopicScreen } from "./screens/Topic";
import { Overlays } from "./ui/Overlays";
import { TabBar } from "./ui/TabBar";

export function App() {
  const { route, param } = useLocation();
  // Every screen opens at its top, not at the scroll position of the screen before it.
  useLayoutEffect(() => {
    scrollTo({ top: 0 });
  }, [route, param]);
  // Sessions take the whole screen: no tab bar, so nothing competes with the answer buttons.
  const session =
    route === "study" ? (
      <StudyScreen key={`study:${param ?? ""}`} param={param} />
    ) : route === "lesson" ? (
      <LessonScreen key={`lesson:${param ?? ""}`} id={param} />
    ) : route === "examrun" ? (
      <ExamRunScreen />
    ) : null;
  return (
    <>
      {session ?? (
        <div className="shell">
          {route === "topic" ? (
            <TopicScreen id={param} />
          ) : route === "exam" ? (
            <ExamScreen />
          ) : route === "progress" ? (
            <ProgressScreen />
          ) : route === "source" ? (
            <SourceScreen />
          ) : route === "bank" ? (
            <BankScreen />
          ) : route === "mistakes" ? (
            <MistakesScreen />
          ) : (
            <CourseScreen />
          )}
          <TabBar route={route} />
        </div>
      )}
      <Overlays />
    </>
  );
}
