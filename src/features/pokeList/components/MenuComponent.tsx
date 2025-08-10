import * as React from 'react';
import Button from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { AreaNo } from '../../../types/types';

export default function BasicMenu(props: { event: (aeraName: AreaNo) => void }) {
    const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
    const open = Boolean(anchorEl);
    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
        setAnchorEl(event.currentTarget);
    };
    const handleClose = () => {
        setAnchorEl(null);
    };

    const clickEvent = (aeraName: AreaNo) => {
        handleClose();
        props.event(aeraName);
    }

    return (
        <div>
            <Button
                id="basic-button"
                aria-controls={open ? 'basic-menu' : undefined}
                aria-haspopup="true"
                aria-expanded={open ? 'true' : undefined}
                onClick={handleClick}
                variant="contained"
            >
                地方を選択
            </Button>
            <Menu
                id="basic-menu"
                anchorEl={anchorEl}
                open={open}
                onClose={handleClose}
                MenuListProps={{
                    'aria-labelledby': 'basic-button',
                }}
            >
                <MenuItem onClick={() => { clickEvent("全国") }}>全国</MenuItem>
                <MenuItem onClick={() => { clickEvent("カントー") }}>カントー</MenuItem>
                <MenuItem onClick={() => { clickEvent("ジョウト") }}>ジョウト</MenuItem>
                <MenuItem onClick={() => { clickEvent("ホウエン") }}>ホウエン</MenuItem>
                <MenuItem onClick={() => { clickEvent("シンオウ") }}>シンオウ</MenuItem>
                <MenuItem onClick={() => { clickEvent("イッシュ") }}>イッシュ</MenuItem>
            </Menu>
        </div>
    );
}