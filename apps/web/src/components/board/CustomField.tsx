import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { type Options } from '../../utils/generateMinesweeperGrid'
import { Window } from '../../common/components/Window'

type CustomFieldProps = {
  // The size the fields start with.
  initial?: Options
  onSubmit: (options: Options) => void
  onClose: () => void
}

const MAX_HEIGHT = 30
const MAX_WIDTH = 24
const MIN_MINES = 10

const clamp = (value: string, min: number, max: number) =>
  Math.min(Math.max(Math.floor(Number(value)) || min, min), max)

// The classic "Custom Field" dialog. OK applies the entered dimensions as a new
// board; Cancel and the title-bar close button dismiss it without changes.
export const CustomField = ({
  initial = { rows: 8, cells: 8, mines: 10 },
  onSubmit,
  onClose,
}: CustomFieldProps) => {
  const { t } = useTranslation()
  const [height, setHeight] = useState(String(initial.rows))
  const [width, setWidth] = useState(String(initial.cells))
  const [mines, setMines] = useState(String(initial.mines))

  // Out-of-range values fall back to the limits: up to 30 rows and 24 columns,
  // and between 10 mines and one fewer than there are cells.
  const handleOk = () => {
    const rows = clamp(height, 1, MAX_HEIGHT)
    const cells = clamp(width, 1, MAX_WIDTH)
    onSubmit({ rows, cells, mines: clamp(mines, MIN_MINES, rows * cells - 1) })
  }

  return (
    <Window title={t('custom.title')} variant="dialog" onClose={onClose}>
      <div className="customFieldBody">
        <div className="customFieldFields">
          <label className="customFieldRow">
            <span>{t('custom.height')}</span>
            <input
              type="number"
              min="1"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
            />
          </label>
          <label className="customFieldRow">
            <span>{t('custom.width')}</span>
            <input type="number" min="1" value={width} onChange={(e) => setWidth(e.target.value)} />
          </label>
          <label className="customFieldRow">
            <span>{t('custom.mines')}</span>
            <input type="number" min="1" value={mines} onChange={(e) => setMines(e.target.value)} />
          </label>
        </div>
        <div className="customFieldButtons">
          <button className="windowButton dialogButton" onClick={handleOk}>
            {t('buttons.ok')}
          </button>
          <button className="windowButton dialogButton" onClick={onClose}>
            {t('buttons.cancel')}
          </button>
        </div>
      </div>
    </Window>
  )
}
