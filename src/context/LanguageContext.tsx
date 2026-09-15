import React, { createContext, useContext, useEffect, useState } from 'react';
import type { Language } from '../types';
import { getInitialLanguage } from '../lib/utils';

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  ru: {
    nav: {
      home: 'Главная',
      projects: 'Проекты',
      experience: 'Опыт',
      contact: 'Контакты'
    },
    home: {
      greeting: 'Привет! Я, Ткаченко Кирилл',
      position: 'Студент Национального колледжа Ирландии',
      description: 'Занимаюсь созданием удобных, современных и красивых интерфейсов, а также изучаю процессы развертывания и автоматизации. Уже имею небольшой опыт в разработке и стремлюсь постоянно прокачивать свои навыки.',
      viewWork: 'Мои работы',
      contact: 'Контакты'
    },
    projects: {
      title: 'Проекты',
      techStack: 'Стек технологий',
      project1: {
        title: 'Настройка CI/CD процесса',
        description: 'Автоматизация сборки и деплоя с использованием Jenkins, Ansible и Groovy.'
      },
      project2: {
        title: 'To-Do приложение',
        description: 'Простое приложение на React с использованием хуков и компонентного подхода.'
      },
      project3: {
        title: 'Этот сайт-резюме',
        description: 'Личный сайт-портфолио с фильтрами, стилями и адаптивным интерфейсом.'
      },
      project4: {
        title: 'Telegram Mini App (диплом)',
        description: 'Справочное веб-приложение для образовательного учреждения на платформе Telegram.'
      },
      project5: {
        title: 'Вкладка "Помощь"',
        description: 'Функциональность раздела справки с отображением вложенных уровней и изображений.'
      },
      project6: {
        title: 'TONWIF',
        description: 'Телеграм-бот для взаимодействия с пользователями.'
      }
    },
    experience: {
      workTitle: 'Опыт работы',
      educationTitle: 'Образование',
      job1: {
        company: 'ЛУКОЙЛ-Технологии',
        position: 'DevOps инженер',
        duration: 'ноябрь 2024 - апрель 2025',
        tasksLabel: '🛠 Задачи:',
        task1: 'Настроил мастер-узел Jenkins с двумя воркер-узлами для распределения выполнения пайплайнов.',
        task2: 'Разработал Jenkins-пайплайны на Groovy для автоматического сравнения Git-репозиториев и обнаружения изменений в коде.',
        task3: 'Автоматизировал запуск зависимых пайплайнов при обнаружении изменений, сократив ручное вмешательство в процесс деплоя.',
        task4: 'Автоматизировал процесс сборки приложения через Jenkins для повышения стабильности деплоя.',
        task5: 'Интегрировал Ansible в CI/CD пайплайн для автоматизации публикации и деплоя приложений.',
        task6: 'Разрабатывал Bash-скрипты и работал с Linux-серверами для поддержки процессов деплоя.',
        task7: 'Применял PowerShell-скрипты и базовое администрирование Windows Server.'
      },
      job2: {
        company: 'ЛУКОЙЛ-Технологии',
        position: 'Frontend разработчик',
        duration: 'июнь 2024 - ноябрь 2024',
        tasksLabel: '💻 Задачи:',
        task1: 'Разрабатывал адаптивные веб-приложения на React и Tailwind CSS.',
        task2: 'Спроектировал и реализовал раздел «Помощь» с пошаговыми инструкциями.',
        task3: 'Разработал адаптивное To-Do приложение на React с переиспользуемыми компонентами.',
        task4: 'Реализовал клиентский роутинг с React Router DOM и интегрировал компоненты Ant Design.',
        task5: 'Использовал GitHub для контроля версий, работал по Agile-практикам (Scrum, Kanban).'
      }
    },
    education: {
      edu1: {
        institution: 'National College of Ireland',
        degree: 'Higher Diploma in Science in Computing',
        duration: '2026 - 2027',
        description: 'Программа охватывает алгоритмы и продвинутое программирование, распределённые системы, структуры данных, архитектуру компьютеров, операционные системы и сети, основы баз данных, объектно-ориентированную инженерию ПО.'
      },
      edu2: {
        institution: 'РГУ нефти и газа (НИУ) имени И.М. Губкина',
        degree: 'Интегрированные информационные автоматизированные системы',
        duration: '2021 - 2025',
        description: 'После университета я получил крепкие фундаментальные знания о программировании, попробовал различные технологии и языки, что позволило мне понять, как устроена разработка на разных уровнях. Помимо технических навыков, я научился добиваться своих целей, независимо от сложности задач.'
      }
    },
    contact: {
      title: 'Ссылки для связи',
      contactInfo: 'Контактная Информация',
      phone: 'Телефон',
      email: 'Почта',
      telegram: 'Telegram',
      resume: 'Резюме',
      downloadPdf: 'Скачать PDF',
      locationAvailability: 'Местоположение и доступность',
      location: 'Местоположение',
      locationValue: 'Москва, Россия',
      timezone: 'Часовой пояс',
      timezoneValue: 'UTC+3 (Moscow Time)',
      availability: 'Доступность',
      availabilityValue: 'Понедельник - Пятница, 9:00 - 18:00',
      professionalProfiles: 'Professional Profiles',
      github: 'GitHub',
      githubDesc: 'Ознакомтесь с мои GitHub профилем',
      linkedin: 'LinkedIn',
      linkedinDesc: 'Моя страница на LinkedIn',
      contactInfoTitle: 'Информация о связи',
      contactInfoDesc: 'Лучший способ связаться со мной — через Telegram или email. Я стараюсь отвечать как можно быстрее, но в крайнем случае отвечаю в течение нескольких часов в рабочие дни.',
      collaborationTitle: 'По вопросам сотрудничества',
      collaborationDesc: 'Активно ищу работу и открыт для всех предложений. Рассмотрю возможности сотрудничества в разных форматах – буду рад обсудить детали.'
    }
  },
  en: {
    nav: {
      home: 'Home',
      projects: 'Projects',
      experience: 'Experience',
      contact: 'Contact'
    },
    home: {
      greeting: 'Hello! I\'m Kirill Tkachenko',
      position: 'Student at the National College of Ireland',
      description: 'I create convenient, modern and beautiful interfaces, and also study deployment and automation processes. I already have some experience in development and strive to constantly improve my skills.',
      viewWork: 'View My Work',
      contact: 'Contact'
    },
    projects: {
      title: 'Projects',
      techStack: 'Tech Stack',
      project1: {
        title: 'CI/CD Process Setup',
        description: 'Build and deployment automation using Jenkins, Ansible and Groovy.'
      },
      project2: {
        title: 'To-Do Application',
        description: 'Simple React application using hooks and component approach.'
      },
      project3: {
        title: 'This Resume Website',
        description: 'Personal portfolio website with filters, styles and responsive interface.'
      },
      project4: {
        title: 'Telegram Mini App (thesis)',
        description: 'Reference web application for educational institution on Telegram platform.'
      },
      project5: {
        title: 'Help Tab',
        description: 'Help section functionality with nested levels and images display.'
      },
      project6: {
        title: 'TONWIF',
        description: 'Telegram bot for user interaction.'
      }
    },
    experience: {
      workTitle: 'Work Experience',
      educationTitle: 'Education',
      job1: {
        company: 'LUKOIL-Technologies',
        position: 'DevOps Engineer',
        duration: 'November 2024 - April 2025',
        tasksLabel: '🛠 Tasks:',
        task1: 'Configured a Jenkins master node with two worker nodes to distribute and streamline pipeline execution.',
        task2: 'Developed Groovy-based Jenkins pipelines to automatically compare Git repositories and detect code changes.',
        task3: 'Automated the triggering of dependent pipelines when changes were detected, reducing manual intervention in the deployment workflow.',
        task4: 'Automated the application build process through Jenkins to improve deployment consistency and reliability.',
        task5: 'Integrated Ansible into the CI/CD pipeline to automate application publishing and deployment tasks.',
        task6: 'Developed Bash scripts for automation and worked with Linux server environments to support deployment workflows.',
        task7: 'Applied PowerShell scripting and basic Windows Server administration to support automation across Windows environments.'
      },
      job2: {
        company: 'LUKOIL-Technologies',
        position: 'Frontend Developer',
        duration: 'June 2024 - November 2024',
        tasksLabel: '💻 Tasks:',
        task1: 'Developed responsive web applications using React and Tailwind CSS, translating design specs into functional interfaces.',
        task2: 'Designed and implemented a dedicated Help section with step-by-step instructions and user guidance.',
        task3: 'Developed a responsive To-Do List application using React, implementing reusable components and a structured architecture.',
        task4: 'Implemented client-side routing with React Router DOM and integrated Ant Design components for consistent UI.',
        task5: 'Used GitHub for version control and collaborated within Agile development practices, including Scrum and Kanban.'
      }
    },
    education: {
      edu1: {
        institution: 'National College of Ireland',
        degree: 'Higher Diploma in Science in Computing',
        duration: '2026 - 2027',
        description: 'Modules include algorithms and advanced programming, distributed systems, data structures, computer architecture, operating systems and networks, introduction to databases, and object-oriented software engineering.'
      },
      edu2: {
        institution: 'Gubkin Russian State University of Oil and Gas (National Research University)',
        degree: 'Integrated Information Automated Systems',
        duration: '2021 - 2025',
        description: 'After graduating, I acquired strong foundational knowledge in programming and explored various technologies and languages, which helped me understand software development at different levels. Beyond technical skills, I learned to achieve my goals regardless of task complexity.'
      }
    },
    contact: {
      title: 'Contact Links',
      contactInfo: 'Contact Information',
      phone: 'Phone',
      email: 'Email',
      telegram: 'Telegram',
      resume: 'Resume',
      downloadPdf: 'Download PDF',
      locationAvailability: 'Location and Availability',
      location: 'Location',
      locationValue: 'Dublin, Ireland',
      timezone: 'Timezone',
      timezoneValue: 'UTC+1 (Dublin Time)',
      availability: 'Availability',
      availabilityValue: 'Monday - Friday, 9:00 - 18:00',
      professionalProfiles: 'Professional Profiles',
      github: 'GitHub',
      githubDesc: 'Check out my GitHub profile',
      linkedin: 'LinkedIn',
      linkedinDesc: 'My LinkedIn page',
      contactInfoTitle: 'Contact Information',
      contactInfoDesc: 'The best way to contact me is via Telegram or email. I try to respond as quickly as possible, but at most I respond within a few hours on business days.',
      collaborationTitle: 'Collaboration Inquiries',
      collaborationDesc: 'Actively looking for work and open to all offers. I will consider cooperation opportunities in different formats - I will be happy to discuss the details.'
    }
  }
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>(getInitialLanguage);

  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'ru' ? 'en' : 'ru');
  };

  const t = (key: string): string => {
    const keys = key.split('.');
    let value: any = translations[language];
    
    for (const k of keys) {
      value = value?.[k];
    }
    
    return value || key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}