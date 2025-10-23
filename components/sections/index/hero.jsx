import { useState } 		from 'react';
import { TypeAnimation } 	from 'react-type-animation';

import Section 		from '../../structure/section';
import Container 	from '../../structure/container';

import space		from '../../utils/spacing.util';

import Icon 		from '../../utils/icon.util'

import HeroBg		from '../../blocks/hero.bg/bg-color-1';

import hero 		from '../../../styles/sections/index/hero.module.scss';
import button 		from '../../../styles/blocks/button.module.scss';

import content		from '../../../content/index/hero.json'


/**
 * TO DO LIST
 *
 * - Create a typog.modules.scss
 *   Load this module onto every component, and use predefined typography classes to keep typography consistent
 *
 * - space.modules.scss
 *   Load this module onto every component, and use predefined spacial classes to keep geometry consistent
 */

export default function Hero() {

	const [typingStatus, setTypingStatus] = useState('Initializing');

	return (
		<Section classProp={`${hero.section}`}>
			<Container spacing={'VerticalXXXL'}>
				<TypeAnimation className={`${hero.preHeader}`}
					sequence={[
						content.intro.startDelay,
						() => { setTypingStatus('typing') },
						content.intro.start,
						() => {	setTypingStatus('typed') },
						content.intro.deleteDelay,
						() => {	setTypingStatus('deleting') },
						content.intro.end,
						() => {	setTypingStatus('deleted') },
						content.intro.restartDelay,
					]}
					speed={content.intro.speed}
					deletionSpeed={content.intro.deletionSpeed}
					wrapper={content.intro.wrapper}
					repeat={Infinity}
				/>
				<section>
					<h1 className={hero.header}>
						{content.header.name}
						</h1>
					<h1 className={`${hero.header} ${hero.primaryDim}`}>
						{content.header.usp}
					</h1>
				</section>
				<section>
					<p className={`${hero.primaryBright} subtitle ${space(["verticalLrg"])}`}>
						{ content.paragraph }
					</p>					
				</section>
				<section
					style={{
						display: 'flex',
						flexWrap: 'wrap',       // allows buttons to move to next line on small screens
						gap: '12px',            // spacing between buttons
						justifyContent: 'center'
					}}
				>
					<button
						style={{ flex: '1 1 200px', minWidth: '140px' }}
						className={`button ${button.primary}`}
						onClick={() => window.open('https://wa.me/6289671875619', '_blank')}
					>
						{content.buttons.primary.title}
					</button>

					<button
						style={{ flex: '1 1 200px', minWidth: '140px' }}
						className={`button ${button.secondary} leaveSite`}
						onClick={() => window.open("https://www.linkedin.com/in/muhammad-rivaldi-irawan-5b0185186/", "_blank")}
					>
						{content.buttons.secondary.title}
					</button>

					<button
						style={{ flex: '1 1 200px', minWidth: '140px' }}
						className={`button ${button.secondary} leaveSite`}
						onClick={() => window.open("https://www.upwork.com/freelancers/~01474ed7be154ed069?mp_source=share", "_blank")}
					>
						{content.buttons.third.title}
					</button>

					<button
						style={{ flex: '1 1 200px', minWidth: '140px' }}
						className={`button ${button.secondary} leaveSite`}
						onClick={() => window.open("https://www.fiverr.com/s/DB1v3vQ", "_blank")}
					>
						{content.buttons.fourth.title}
					</button>
				</section>

			</Container>
			<HeroBg theme="bg-color-1" />
		</Section>
	)
}