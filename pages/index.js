import Head from 'next/head';
import Layout, { siteTitle } from '../components/layout';
import utilStyles from '../styles/utils.module.css';
 
export default function Home() {
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <section className={utilStyles.headingMd}>
        <strong>
          1. When you think about a "perfect" website, are you more drawn to how it (UI/UX, animations, layouts) or how it (databases, user authentication, logic)? Explain why.
        </strong>
        <p>
          I am more intrigued in a website's internal logic, databases, and user authentication. A website's performance dictates its dependability, security, and long-term usage, even though visual design and user experience are crucial. Inadequate data handling or unreliable systems cannot be made up for by a well-designed interface. Because it guarantees that features work properly and that consumers can engage with the website safely and effectively, I find the behind-the-scenes structure to be more interesting.
        </p>

        <strong>
          2. Are there specific technologies or frameworks you are eager to learn (e.g., React, Tailwind CSS, Node.js, Next.js)?
        </strong>
        <p>
          I am enthusiastic about mastering Tailwind CSS as it enables quicker and more uniform styling while ensuring clean and well-structured layouts. Moreover, I aim to enhance my abilities in React, Next.js, and Node.js. Even though we encountered these technologies last semester, I want to develop a deeper insight into them, particularly in creating more intricate, real-world applications.
        </p>

        <strong>
          3. What is one specific feature you’ve seen on a modern website that you’ve always wondered how to build?
        </strong>
        <p>
          A feature I have always been curious about creating is real-time updates, like live alerts or immediate content changes without needing to refresh the page. Examples feature chat platforms, real-time tracking, or notification icons that refresh instantly. This aspect is intriguing as it necessitates collaboration among frontend interfaces, backend logic, databases, and real-time technologies, rendering it a robust illustration of the intricacies of contemporary web development.
        </p>
        <p>
          (This is a sample website - you’ll be building a site like this on{' '}
          <a href="https://nextjs.org/learn">our Next.js tutorial</a>.)
        </p>
      </section>
    </Layout>
  );
}