import MainLayout from "../layouts/MainLayout";
import Header from "../components/Header";
import About from "../components/About";
import Projects from "../components/Projects";

function ProfilePage() {
  return (
    <MainLayout>
      <Header />
      <About />
      <Projects />
    </MainLayout>
  );
}

export default ProfilePage;
