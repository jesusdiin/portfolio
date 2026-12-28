import React from 'react';
import './projects.css';
import { useLanguage } from '../../i18n/LanguageContext';
import Reveal from '../reveal/Reveal';

const PLATFORM_ICONS = {
	Android: 'bxl-android',
	iOS: 'bxl-apple',
};

const PROJECTS = [
	{
		key: 'caturra',
		icon: 'bx bx-coffee-togo',
		url: 'https://caturrapos.com/',
		playStore: 'https://play.google.com/store/apps/details?id=mx.diino.bobapos',
		platforms: ['Android', 'iOS'],
		live: true,
	},
];

const Projects = () => {
	const { t } = useLanguage();

	return (
		<section className="projects section" id="portfolio">
			<h2 className="section_title">{t('projects.title')}</h2>
			<span className="section_subtitle">{t('projects.subtitle')}</span>

			<Reveal className="projects_container container grid reveal--stagger">
				{PROJECTS.map((project) => (
					<article className="projects_card" key={project.key}>
						<div className="projects_visual" aria-hidden="true">
							<i className={`${project.icon} projects_visual_icon`}></i>
						</div>

						<div className="projects_content">
							{project.live && (
								<span className="projects_badge">{t('projects.badge')}</span>
							)}
							<h3 className="projects_title">{t(`projects.${project.key}.title`)}</h3>
							<p className="projects_description">{t(`projects.${project.key}.description`)}</p>

							<ul className="projects_platforms">
								{project.platforms.map((platform) => (
									<li className="projects_platform" key={platform}>
										<i className={`bx ${PLATFORM_ICONS[platform]}`}></i>
										{platform}
									</li>
								))}
							</ul>

							<div className="projects_actions">
								<a
									href={project.url}
									target="_blank"
									rel="noopener noreferrer"
									className="button button--flex projects_button"
								>
									{t('projects.website')}
									<i className="uil uil-arrow-up-right projects_button_icon"></i>
								</a>
								{project.playStore && (
									<a
										href={project.playStore}
										target="_blank"
										rel="noopener noreferrer"
										className="button button--flex projects_button projects_button--outline"
									>
										<i className="bx bxl-play-store projects_store_icon"></i>
										{t('projects.googlePlay')}
									</a>
								)}
							</div>
						</div>
					</article>
				))}
			</Reveal>
		</section>
	);
};

export default Projects;
