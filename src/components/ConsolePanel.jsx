import { BookOpen } from "lucide-react";

export default function ConsolePanel({ heading, copy }) {
  return (
    <div className="console">
      <div>
        <div className="brand-row">
          <span className="brand-icon">
            <BookOpen size={24} strokeWidth={2.25} />
          </span>
          <span className="brand">FuturaX Interactive Labs</span>
        </div>
        {/* <p className="tagline">
          Active-learning simulations and concept reviews for science and social science.
        </p> */}

        {(heading || copy) && (
          <div className="site-note">
            <p>
              <b>{heading}</b> {copy}
            </p>
          </div>
        )}

        {/* <div className="wings">
          <span className="wing">
            <span className="wing-dot science" /> Science
          </span>
          <span className="wing">
            <span className="wing-dot math" /> Mathematics
          </span>
          <span className="wing">
            <span className="wing-dot social" /> Social Sciences
          </span>
        </div> */}
      </div>

      {/* <div className="console-footer">
        FuturaX Interactive Labs
        <br />
        Session saved to this browser only
      </div> */}
    </div>
  );
}
