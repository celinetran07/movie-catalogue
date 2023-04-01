import React from 'react';
import '../Styles/Translation.scss';
import { useTranslation } from 'react-i18next';

function Translation() {
	// used for static translation
	const lngs = {
		en: { nativeName: 'English' },
		fr: { nativeName: 'Français' }, 
		ru: { nativeName: 'Русский' }, 
		ar: { nativeName: 'հայերեն' }
	};
	const { i18n } = useTranslation();
	
	return (
		<select onChange={(e) => i18n.changeLanguage(e.target.value)}>
			{Object.keys(lngs).map((lng) => (
				<option key={lng} value={lng} selected={i18n.resolvedLanguage === lng}>{lngs[lng].nativeName}</option>
			))}
		</select>
    );

}
export default Translation;