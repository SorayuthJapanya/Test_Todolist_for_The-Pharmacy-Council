export const Footer = () => {
  return (
    <footer className="footer sm:footer-horizontal footer-center bg-base-300 text-base-content p-4">
      <aside>
        <p>
          Copyright © {new Date().getFullYear()} - ToDoList App. Build with
          React & Node.js for Fullstack Developer Coding Test.
        </p>
      </aside>
    </footer>
  );
};
