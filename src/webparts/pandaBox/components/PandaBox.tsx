import * as React from 'react';
import styles from './PandaBox.module.scss';
import type { IPandaBoxProps } from './IPandaBoxProps';
import { escape } from '@microsoft/sp-lodash-subset';


const PandaBox: React.FC<IPandaBoxProps> = (props) => {

  const {
    description,
    isDarkTheme,
    environmentMessage,
    userDisplayName
  } = props;

  return (
    <section className={`${styles.pandaBox}`}>
      <div className={styles.welcome}>
        <h2>Well done, {escape(userDisplayName)}!</h2>
        <div>{environmentMessage}</div>
        <div>Web part property value: <strong>{escape(description)}</strong></div>
        <div>This is a web part box in {isDarkTheme ? 'Dark' : 'Light'} theme!</div>
      </div>
    </section>
  );

}

export default PandaBox;
