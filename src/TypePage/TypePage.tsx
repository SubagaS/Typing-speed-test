import styles from './styles.module.css';
import logoSmall from './../assets/images/logo-small.svg';
import logoLarge from './../assets/images/logo-large.svg';
import trophyIcon from './../assets/images/icon-personal-best.svg';
import data from './../../data.json';
import { useState } from 'react';

type LevelsArray = {
  id: string;
  text: string;
};

function TypePage() {
  const windowWidth = window.innerWidth;
  const easyItems: LevelsArray[] = data.easy;
  const randomEasyIndex: number = Math.floor(Math.random() * easyItems.length);
  const easyText: string = easyItems[randomEasyIndex].text;
  easyText.split('');

  const [difficultyText, setDifficultyText] = useState(easyText);
  const [timer, setTimer] = useState(0);
  const [key, setKey] = useState('');

  function textGenerator(difficulty) {
    const items: LevelsArray[] = data[difficulty];
    const randomIndex: number = Math.floor(Math.random() * items.length);
    setDifficultyText(items[randomIndex].text);
  }

  function startTimer() {
    setInterval(() => {
      setTimer((t) => {
        if (t < 60) {
          return t + 1;
        } else {
          clearInterval(t);
          return t;
        }
      });
    }, 1000);
  }

  function handleKeyDown(e) {
    setKey(e.target.value);
  }
  console.log(key);

  return (
    <>
      <div className={styles.headerContainer}>
        {windowWidth > 500 ? (
          <>
            <img
              src={logoLarge}
              alt="logo-large"
              className={styles.largeLogoIcon}
            />
            <div className={styles.personalBestContainer}>
              <img
                src={trophyIcon}
                alt="trophy-icon"
                className={styles.trophyIcon}
              />
              <p className={styles.personalBestText}>
                Personal best: <span>92WPM</span>
              </p>
            </div>
            {data.easy.map((item) => {
              <p>{item.text}</p>;
              // console.log(item.text);
            })}
          </>
        ) : (
          <>
            <img
              src={logoSmall}
              alt="logo-small"
              className={styles.smallLogoIcon}
            />
            <div className={styles.personalBestContainer}>
              <img
                src={trophyIcon}
                alt="trophy-icon"
                className={styles.trophyIcon}
              />
              <p className={styles.personalBestText}>
                Best: <span>92WPM</span>
              </p>
            </div>
          </>
        )}
      </div>
      <div className={styles.typeDataContainer}>
        <div className={styles.typeSpeed}>
          <p className={styles.wpmText}>
            WPM: <span>40</span>
          </p>
          <p className={styles.divider}>|</p>
          <p className={styles.accuracyText}>
            Accuracy: <span>94%</span>
          </p>
          <p className={styles.divider}>|</p>
          <p className={styles.timeText}>
            Time: <span>{timer}</span>
          </p>
        </div>
        <div className={styles.typeOptions}>
          <div className={styles.typeLevel}>
            <p className={styles.difficultyText}>Difficulty:</p>
            <button
              className={styles.levelBtn}
              onClick={() => textGenerator('easy')}
            >
              Easy
            </button>
            <button
              className={styles.levelBtn}
              onClick={() => textGenerator('medium')}
            >
              Medium
            </button>
            <button
              className={styles.levelBtn}
              onClick={() => textGenerator('hard')}
            >
              Hard
            </button>
          </div>
          <p className={styles.divider}>|</p>
          <div className={styles.typeMode}>
            <p className={styles.modeText}>Mode:</p>
            <button className={styles.modeBtn} onClick={startTimer}>
              Timed(60s)
            </button>
            <button className={styles.modeBtn}>Passage</button>
          </div>
        </div>
      </div>
      <hr />
      <div className={styles.levelText}>
        <div>{difficultyText}</div>
        <div className={styles.userKeyContainer}>
          <span>
            {difficultyText.split('').map((expectedLetter, index) => {
              const typedLetter = key[index];
              console.log(typedLetter);
              let color = styles.modeText;
              if (typedLetter) {
                color =
                  expectedLetter === typedLetter
                    ? styles.userKeyText
                    : styles.wrongText;
              }
              return <span className={color}>{expectedLetter}</span>;
            })}
          </span>
        </div>
        <div className={styles.inputTextContainer}>
          <textarea onChange={handleKeyDown} className={styles.inputText} />
        </div>
      </div>
    </>
  );
}

export default TypePage;
