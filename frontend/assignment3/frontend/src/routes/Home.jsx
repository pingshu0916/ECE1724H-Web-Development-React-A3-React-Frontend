// This component serves as the home page, displaying the paper list and create form
import { useState } from "react";
import PaperList from "../components/PaperList";
import PaperForm from "../components/PaperForm";
import styles from "../styles/Home.module.css";

function Home() {
  const [message, setMessage] = useState(null);
  // TODO: Implement paper creation
  // 1. Fetch all authors (GET /api/authors) and filter them using paperData.authorIds to create the authors array
  // 2. Send POST request to /api/papers with { title, publishedIn, year, authors }
  // 3. If successful:
  //    - Set message to "Paper created successfully"
  //    - After a 3-second delay, refresh page to show new paper using location.reload()
  //    Note: Refreshing the page is not the best practice in React applications
  //    because it:
  //    - Goes against React's single-page application philosophy
  //    - Provides worse user experience (screen flashes)
  //    - Is less efficient (reloads all resources)
  //    A better solution would be to update the component's state,
  //    but for simplicity in this assignment, we'll use page refresh.
  // 4. If request fails:
  //    - Set message to "Error creating paper"
  const handleCreatePaper = async (paperData) => {
    setMessage(null);

    try {
      const res = await fetch("/api/authors");
      if (!res.ok) throw new Error("Failed to load authors");

      const data = await res.json();
      const allAuthors = data.authors || [];

      const selectedAuthors = allAuthors.filter(author =>
        paperData.authorIds.includes(author.id)
      ).map(({ id, ...rest }) => rest);

      const newPaper = {
        title: paperData.title,
        publishedIn: paperData.publishedIn,
        year: paperData.year,
        authors: selectedAuthors,
      };

      const postRes = await fetch("/api/papers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newPaper),
      });

      if (!postRes.ok) throw new Error("Failed to create paper");

      setMessage("Paper created successfully");
      setTimeout(() => location.reload(), 3000);

    } catch (err) {
      setMessage("Error creating paper");
    }
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Paper Management System</h1>

      {message && <div>{message}</div>}

      <h2 className={styles.sectionTitle}>Create New Paper</h2>
      <PaperForm onSubmit={handleCreatePaper} />

      <h2 className={styles.sectionTitle}>Papers</h2>
      <PaperList />
    </div>
  );
}

export default Home;
