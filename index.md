---
layout: home
title: Home
---

# **About**

I am a web developer based in Bandung, Indonesia, with a deep passion for programming and a continuous drive to learn. I am currently focused on advancing my skills in web development, with the goal of becoming a professional developer in the future. I thrive on new challenges and opportunities to enhance my knowledge and expertise. I am always eager to improve and stay up to date with the latest in web technologies. You can find my CV [here](cv) and my resume [here](assets/files/cv.pdf) in PDF format, or you can also reach me via email at [okywahyu1@gmail](mailto:okywahyu1@gmail.com).

---

## **Latest Posts**

<ul>
  {% for post in site.posts limit:5 %}
    <li>
      <a href="{{ post.url | prepend: site.baseurl }}">{{ post.title }}</a>
      <time datetime="{{ post.date | date_to_xmlschema }}" class="post-date">
        {{ post.date | date: "%B %e, %Y" }}
      </time>
    </li>
  {% endfor %}
</ul>

see all posts <a href="{{ site.baseurl }}/posts/">here</a>
