
export default function Footer() {
  return (
    <div>
      <footer className="text-[14px] font-[600] text-black footer-text-1 border-t mt-3 p-6 text-center">
        © {new Date().getFullYear()} NeoLearn — All rights reserved.
      </footer>
    </div>
  );
}
