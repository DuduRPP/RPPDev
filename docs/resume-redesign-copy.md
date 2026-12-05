# Résumé copy for approval

Copy revision 2 for [requirements revision 1](https://github.com/DuduRPP/RPPDev/issues/3) and [architecture revision 2](features/cloud-resume/architecture.md). English and Japanese retain the existing titles, headings and prose. Brazilian Portuguese translates the same facts.

## Page copy

| Field | English | 日本語 | Português (Brasil) |
| --- | --- | --- | --- |
| Document title | DuduRPP \| Résumé | DuduRPP \| 経歴 | DuduRPP \| Currículo |
| Language landmark and summary prefix | Language | 言語 | Idioma |
| Introduction section name | Introduction | 自己紹介 | Apresentação |
| Introduction text | I study computer engineering and work as a software development intern. My interests include backend development, systems programming, and distributed systems. | 大学でコンピュータ工学を学びながら、ソフトウェア開発インターンとして働いています。バックエンド開発、システムプログラミング、分散システムに関心があります。 | Estudo Engenharia de Computação e trabalho como estagiário de desenvolvimento de software. Tenho interesse em desenvolvimento back-end, programação de sistemas e sistemas distribuídos. |
| Social links heading | Socials | SNS | Redes sociais |
| Education heading | Education | 学歴 | Formação acadêmica |
| Education text | University of Campinas (Unicamp). Undergraduate studies in Computer Engineering, Computer Systems track. Certificate of Studies in Software Engineering. Coursework in algorithms and data structures, operating systems, computer networks, and distributed systems. | カンピーナス州立大学（Unicamp）。コンピュータ工学専攻（コンピュータシステムコース）に在学中。ソフトウェア工学の履修証明書を取得。主な履修分野は、アルゴリズムとデータ構造、オペレーティングシステム、コンピュータネットワーク、分散システムです。 | Universidade Estadual de Campinas (Unicamp). Graduação em andamento em Engenharia de Computação, modalidade Sistemas de Computação. Certificado de Estudos em Engenharia de Software. Disciplinas cursadas em algoritmos e estruturas de dados, sistemas operacionais, redes de computadores e sistemas distribuídos. |
| Experience heading | Professional Experience | 職務経験 | Experiência profissional |
| Experience text | Software Development Intern · SiDi. Contributed to data synchronization for Windows applications in C# and C++. Wrote unit and integration tests, optimized SQL queries, and investigated performance issues and crashes. | ソフトウェア開発インターン（SiDi）。C#とC++を用いたWindowsアプリケーションのデータ同期機能の開発に携わりました。単体テストと結合テストの作成、SQLクエリの最適化、性能上の問題やクラッシュの調査を担当しました。 | Estágio em desenvolvimento de software no SiDi. Contribuí para a sincronização de dados de aplicativos Windows em C# e C++. Escrevi testes unitários e de integração, otimizei consultas SQL e investiguei problemas de desempenho e encerramentos inesperados. |
| Projects heading | Projects | プロジェクト | Projetos |
| Projects text | Backend APIs and services. Built APIs and backend services with Django and Spring Boot. | バックエンドAPIとサービス。DjangoとSpring Bootを用いて、APIとバックエンドサービスを開発しました。 | APIs e serviços back-end. Desenvolvi APIs e serviços back-end com Django e Spring Boot. |
| Skills heading | Skills | スキル | Competências |
| Skills text | C#, C++, Python, Java, .NET, Django, Spring Boot, SQL and NoSQL databases, Docker, AWS, Git, unit and integration testing. | C#、C++、Python、Java、.NET、Django、Spring Boot、SQL・NoSQLデータベース、Docker、AWS、Git、単体テスト・結合テスト。 | C#, C++, Python, Java, .NET, Django, Spring Boot, bancos de dados SQL e NoSQL, Docker, AWS, Git, testes unitários e de integração. |

## Metadata and controls

| Field | English | 日本語 | Português (Brasil) |
| --- | --- | --- | --- |
| Description | DuduRPP’s résumé, with education in computer engineering, software development experience, backend projects, skills, and AWS certifications. | DuduRPPの経歴。コンピュータ工学の学歴、ソフトウェア開発の経験、バックエンドのプロジェクト、スキル、AWS認定資格を掲載しています。 | Currículo de DuduRPP com formação em engenharia de computação, experiência em desenvolvimento de software, projetos back-end, competências e certificações AWS. |
| Current language indicator | Current language | 現在の言語 | Idioma atual |
| Theme button name | Dark mode | ダークモード | Modo escuro |
| Certifications heading | Certifications | 認定資格 | Certificações |
| Issuer information for each credential link | Issuer information | 発行元の情報 | Informações do emissor |

## Shared names and link text

- Use one H1 with the display identity `DuduRPP`.
- The disclosure trigger joins the localized language prefix and the current native name with a space. Its visible text is the native name only. The three link names in order are `English`, `日本語` and `Português (Brasil)`. Append the localized current language indicator to the current link, separated by a space.
- Social links use `GitHub` and `LinkedIn` in that order. Keep the existing destinations. [GitHub](https://github.com/DuduRPP) · [LinkedIn](https://www.linkedin.com/in/eduardorambauske/)
- Each credential link uses its official name, followed by the localized issuer information label in a secondary line. The combined link text is the credential name, a space, and the label.
- `AWS Certified Cloud Practitioner`. [Issuer information](https://www.credly.com/org/amazon-web-services/badge/aws-certified-cloud-practitioner)
- `AWS Certified AI Practitioner`. [Issuer information](https://www.credly.com/org/amazon-web-services/badge/aws-certified-ai-practitioner)
- Avatar and badge image alt attributes are empty. The globe, chevron, sun and moon are decorative. Control state is conveyed through native disclosure semantics, `aria-current` and `aria-pressed`.
