/** Line drawing of a row of buildings, in place of a hero photo. */
export function FacadeDrawing() {
  return (
    <div className='reveal-scale relative flex aspect-[4/3] items-end overflow-hidden rounded-4xl rounded-br-[7rem] bg-inverse text-accent shadow-photo'>
      <svg
        viewBox='0 0 440 330'
        fill='none'
        stroke='currentColor'
        strokeWidth='5'
        strokeLinecap='round'
        strokeLinejoin='round'
        role='img'
        aria-label='Lijntekening van een rij panden'
        className='w-full'
      >
        <path d='M40 300V140l50 -52l50 52V300' />
        <rect x='60' y='160' width='22' height='30' rx='3' />
        <rect x='98' y='160' width='22' height='30' rx='3' />
        <rect x='60' y='212' width='22' height='30' rx='3' />
        <rect x='98' y='212' width='22' height='30' rx='3' />
        <path d='M78 300v-38a12 12 0 0124 0v38' />
        <path d='M140 300V110h14v-22h14v-20h30v20h14v22h14V300' />
        <rect x='154' y='130' width='22' height='30' rx='3' />
        <rect x='190' y='130' width='22' height='30' rx='3' />
        <rect x='154' y='182' width='22' height='30' rx='3' />
        <rect x='190' y='182' width='22' height='30' rx='3' />
        <path d='M171 300v-38a12 12 0 0124 0v38' />
        <path d='M226 300V170l52 -46l52 46V300' />
        <rect x='248' y='186' width='22' height='30' rx='3' />
        <rect x='286' y='186' width='22' height='30' rx='3' />
        <path d='M266 300v-38a12 12 0 0124 0v38' />
        <path d='M330 300V92h70v208M352 118h26M352 146h26M352 174h26M352 202h26M352 230h26' />
        <path d='M16 300h408' className='stroke-brand' />
      </svg>
    </div>
  );
}
