

const HeaderTopMenu1 = (props) => {
    const {top} = props;
    return (
        <li>
            <span>{top.curren}</span>
            <select name="changed">
                <option value="1">{top.val1}</option>
                <option value="2">{top.val2}</option>
            </select>
        </li>
    );
}

export default HeaderTopMenu1;