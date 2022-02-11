import React from 'react';


const Text = ({lang, language, str}) => {

    if(lang){
        if(language[lang][str]){
            return <>{language[lang][str]}</>;
        }else{
            return <>{str}</>;
        }

    }
    return <></>;


};
export default Text;
