// Core packages
import Image from 'next/image'

// Section structure
import Section from '../../structure/section';
import Container from '../../structure/container';

// Section general blocks
import SectionTitle from '../../blocks/section.title.block'
import SectionGridBg from '../../blocks/section.grid.block'

// Section specific blocks
import BadgesBlock from '../../blocks/about.badges.block'
import CopyBlock from '../../blocks/about.copy.block'

// Section scss
import about from '../../../styles/sections/index/about.module.scss';

/**
 * Section: About
 * An overview of yourself.
 * Highlight your top level attributes and disciplines.
 * 
 * @returns {jsx} <About />
 */
export default function About() {
	return (
		<Section classProp={about.section}>	
			<Container spacing={['verticalXXXLrg']}>
				<SectionTitle
					title="About Me"
					preTitle="Synopsis"
					subTitle="With a diverse skill set that spans backend development, frontend work, database design, system architecture, and digital product building, I am a well-rounded software engineer."
				/>
				<section className={about.content}>
					<div className={about.image}>
						<img src="/img/family.jpeg" alt="Rivaldi family photo"/>
						{/* <Image src="/img/family-photo.jpg" width={600} height={800}/> */}
					</div>
					<div className={about.copy} >
						<CopyBlock 
							title="Soft skills that actually do the work."
							containerClass={about.container}
							iconClass={about.icon}
							icon={[ 'fat', 'ear-listen' ]}
							copy="Beyond coding and building digital solutions, I’m great at leading projects, juggling tasks, and keeping things on track—skills sharpened as a husband and dad of one. When I’m not behind a keyboard, you’ll find me staying active, hitting the slopes, or just moving fast enough to keep up with life. I bring energy, passion, and a knack for making things happen to every project."
						/>
						<BadgesBlock 
							title="Reasearch and planning" 
							containerClass={about.container}
							list={methods} 
							fullContainer="fullContainer"
							block="methods" 
							icon="fingerprint"
							copy="I love diving into the blueprint of a project. From system architecture to database design, I enjoy mapping out all the pieces that make a digital experience smooth, functional, and enjoyable."
							//invertedColor="invertedColor"
							headerIcon={`${about.icon}`}
						/>
					</div>
				</section>	
			</Container>
		</Section>
	)
}

const methods = [
	{ key: 'planet-moon', name: 'System Architecture', type: 'fad' },
	{ key: 'qrcode', name: 'Project Planning', type: 'fad' },
	{ key: 'window', name: 'Backend & API Design', type: 'fad' },
	{ key: 'cubes', name: 'Database Strategy', type: 'far' },
	{ key: 'layer-plus', name: 'Code Quality & Standards', type: 'fad' },
	{ key: 'solar-system', name: 'Team Collaboration', type: 'fad' },
]