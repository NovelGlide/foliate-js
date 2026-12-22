// The spreads of a book's fixed-layout pages, in reading order. A reflowed
// page is in none and ends the spread before it; a centered page, or one
// with no spread, is a spread of its own.
export const getSpreads = (sections, { rtl, spread }) => {
    const ltr = !rtl
    return sections.reduce((arr, section, i) => {
        const last = arr[arr.length - 1]
        const isUsed = last.left || last.right || last.center
        const newSpread = () => {
            const spread = {}
            arr.push(spread)
            return spread
        }
        if (section.layout === 'reflowable') {
            if (isUsed) newSpread()
            return arr
        }
        const { pageSpread } = section
        if (pageSpread === 'center' || spread === 'none' || section.spread === 'none') {
            const spread = isUsed ? newSpread() : last
            spread.center = section
        }
        else if (pageSpread === 'left') {
            const spread = last.center || last.left || ltr && i ? newSpread() : last
            spread.left = section
        }
        else if (pageSpread === 'right') {
            const spread = last.center || last.right || rtl && i ? newSpread() : last
            spread.right = section
        }
        else if (ltr) {
            if (last.center || last.right) newSpread().left = section
            else if (last.left || !i) last.right = section
            else last.left = section
        }
        else {
            if (last.center || last.left) newSpread().right = section
            else if (last.right || !i) last.left = section
            else last.right = section
        }
        return arr
    }, [{}]).filter(spread => spread.left || spread.right || spread.center)
}
