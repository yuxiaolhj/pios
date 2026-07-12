import Link from 'next/link';

export default function HomePage() {
  return (
    <main>
      <h1>PIOS</h1>
      <p>Project Intelligence Operating System</p>
      <p>工程骨架与 Survey → Freeze 纵向切片已初始化。</p>
      <Link href="/survey">进入现场勘查工作台</Link>
    </main>
  );
}
