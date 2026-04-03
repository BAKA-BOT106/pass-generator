import React from 'react'
import { MdContentCopy } from "react-icons/md";
import './PassWord.css'
import { useState } from 'react';
import { UC, LC, NU, SC } from '../data/data.js'


const PassWord = () => {

    const [passText, setPassText] = useState('')
    const [upperCase, setUpperCase] = useState(false)
    const [lowerCase, setLowerCase] = useState(false)
    const [numbers, setNumbers] = useState(false)
    const [specialCharText, setSpecialCharText] = useState(false)
    const [passLength, setPassLength] = useState(8)


    const copyText = async () => {
        try {
            await navigator.clipboard.writeText(passText);
        } catch (error) {
            console.log('failed to copy')
        }
    }

    const passClick = () => {
        let char = ''
        let finalChar = ''

        if (upperCase || lowerCase || numbers || specialCharText) {
            if (upperCase) char += UC
            if (lowerCase) char += LC
            if (numbers) char += NU
            if (specialCharText) char += SC

            for (let i = 0; i < passLength ; i++) {
                finalChar += char.charAt(Math.floor(Math.random() * char.length))
            }
            setPassText(finalChar)
        }
        else {
            alert("Select One checkbox")
        }
    }


    return (
        <div className='pass-container'>
            <div className='pass-gen-box'>
                <input type="text" value={passText} readOnly />
                <MdContentCopy size='1.5em' onClick={copyText} className='copy-btn' />
            </div>
            <div className='pass-length'>
                <input type="range" min='8' max='32' value={passLength} onChange={(e) => setPassLength(e.target.value)} className='pass-len-num-main' />
                <input type="text" value={passLength} className='pass-len-num' readOnly />
            </div>
            <div className='uperCase-checkbox'>
                <label>Include UperCase</label>
                <input type="checkbox" checked={upperCase} onChange={() => setUpperCase(!upperCase)} />
            </div>
            <div className='lowerCase-checkbox'>
                <label>Include LowerCase</label>
                <input type="checkbox" checked={lowerCase} onChange={() => setLowerCase(!lowerCase)} />
            </div>
            <div className='numbers-checkbox'>
                <label>Include Numbers</label>
                <input type="checkbox" checked={numbers} onChange={() => setNumbers(!numbers)} />
            </div>
            <div className='specialChar-checkbox'>
                <label>Include SpecialChar</label>
                <input type="checkbox" checked={specialCharText} onChange={() => setSpecialCharText(!specialCharText)} />
            </div>

            <button className='pass-gen-btn' onClick={() => passClick()}>Password Generate</button>
        </div>
    )
}

export default PassWord
