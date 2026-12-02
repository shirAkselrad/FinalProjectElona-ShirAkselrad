import styles from "./recoveryCodeBox.module.css";
function RecoveryCodeBox({value,index,inputRef, onChange,onKeyDown, onPaste, onBlur, error})
{
  return(
    <input
     ref={inputRef}
     className={`${styles.box} ${value? styles.filled:""} ${error?styles.invalid:""}`}
     type="text"
     inputMode="numeric"
     autoComplete={index===0?"one-time-code":"off"}
     maxLength={1}
     value={value}
     aria-label={`Verification code digit ${index+1}`}
     aria-invalid={Boolean(error)}
     onChange={onChange}
     onKeyDown={onKeyDown}
     onPaste={onPaste}
     onBlur={onBlur}
     onFocus={(e)=>e.target.select()}
     onClick={(e)=>e.target.select()} 
         />
  )
}
export default RecoveryCodeBox; 