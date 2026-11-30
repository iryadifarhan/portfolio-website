import { Fragment } from "react";
import styles from "./HeroName.module.css";

const flipLeadInMs = 35;
const flipStaggerMs = 22;
const sweepPauseMs = 140;
const sweepStaggerMs = 70;

export default function HeroName({ name }: { name: string }) {
  const words = Array.from(name.matchAll(/\S+/g));
  const lastFlipDelay = flipLeadInMs + (name.trimEnd().length - 1) * flipStaggerMs;

  return (
    <span aria-hidden="true">
      {words.map((word, wordIndex) => (
        <Fragment key={word.index}>
          {wordIndex > 0 && " "}
          <span className={styles.word}>
            {Array.from(word[0], (letter, index) => {
              const position = word.index + index;
              const flipDelay = flipLeadInMs + position * flipStaggerMs;
              const sweepDelay = lastFlipDelay + sweepPauseMs + position * sweepStaggerMs;

              return (
                <span
                  key={index}
                  className={styles.letter}
                  style={{ animationDelay: `${flipDelay}ms, calc(var(--flip-duration) + ${sweepDelay}ms)` }}
                >
                  {letter}
                </span>
              );
            })}
          </span>
        </Fragment>
      ))}
    </span>
  );
}
