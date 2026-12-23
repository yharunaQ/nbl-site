import Link from 'next/link';
import styles from './Materials.module.css';

export default function DecemberPolicyLinks() {
  return (
    <p className={styles.decemberLinks}>
      制度を資料で確かめる　
      <Link href="/december-brief">12月22日の障害者雇用分科会に向けた意見書案を読む</Link>
      <span aria-hidden="true">　／　</span>
      <Link href="/employment-amendments#quota">NBLの改正提案と現行条文を比べる</Link>
    </p>
  );
}
