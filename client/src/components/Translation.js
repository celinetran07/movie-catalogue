import React from 'react';
import '../Styles/Translation.scss';
import { useTranslation } from 'react-i18next';

/**
 * This will render a dropdown moneu containing the languages that the website is able to translate
 * @returns React App Component containing all movie cards found from the user's search.
 * @author Amina Turdalieva, Celine Tran
 */
function Translation(props) {
	// used for static translation
	const lngs = {
		en: { nativeName: 'English' },
		fr: { nativeName: 'Français' },
		ru: { nativeName: 'Русский' },
		ar: { nativeName: 'հայերեն' }
	};
	const { i18n } = useTranslation();

	return (
		<select onChange={(e) => i18n.changeLanguage(e.target.value)} value={i18n.resolvedLanguage} className={`translation-box ${props.color}`}>
			{Object.keys(lngs).map((lng) => (
				<option key={lng} value={lng}>
					{lngs[lng].nativeName}
				</option>
			))}
		</select>
	);

}
export default Translation;