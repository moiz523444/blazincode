import sphere from '../assets/images/sphere.png';
import SmartLink from './SmartLink';
import { ArrowUpRight } from './Icons';
import './About.css';

export default function About() {
  return (
    <section id="about" className="about container section" aria-labelledby="about-title">
      <h2 id="about-title" className="about__title">
        About us
      </h2>

      <img src={sphere} alt="" className="about__orb orb-spin" loading="lazy" />

      <div className="about__content">
        <p className="body-lg">
          Blazin Code is a creative digital agency where innovative thinking, purposeful design, and
          modern technology come together to create exceptional digital experiences. We specialize in
          website development, mobile applications, UI/UX design, brand identity, custom software
          solutions, and digital marketing, helping businesses transform ambitious ideas into powerful
          digital products. Our approach goes beyond creating visually appealing designs; we focus on
          building meaningful experiences that connect brands with their audiences, solve real business
          challenges, and support long-term growth. From the initial concept and creative strategy to
          design, development, and final execution, we bring every element together with precision,
          creativity, and attention to detail. We believe every brand has a unique story worth telling,
          and our mission is to bring that story to life through digital solutions that are engaging,
          functional, and built for the future. At Blazin Code, we don&apos;t just build websites and
          applications we create digital experiences that make brands stand out.
        </p>
        <SmartLink href="/about" className="btn btn--primary">
          <span>Explore More About Us</span>
          <ArrowUpRight />
        </SmartLink>
      </div>
    </section>
  );
}
