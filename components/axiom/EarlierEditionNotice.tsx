import styles from './SelectedEdition.module.css';

export default function EarlierEditionNotice({ children }: { children: string }) {
  return (
    <p className={styles.notice} id="previous-edition" tabIndex={-1}>
      {children}
    </p>
  );
}
