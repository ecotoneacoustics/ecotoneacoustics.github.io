/** the floor plan behind the figures: a wide one, and a tall one for phones. Its lines are drawn when it is seen (features/about/reveals) */
export function FloorPlan() {
  return (
    <>
      <svg className="phone:hidden" viewBox="-6 -6 1412 672" fill="none" aria-hidden="true">
        <g className="plan-thin">
          <path d="M389 139A470 470 0 0 1 389 521" />
          <path d="M424 123A508 508 0 0 1 424 537" />
          <path d="M459 108A546 546 0 0 1 459 552" />
          <path d="M494 92A584 584 0 0 1 494 568" />
          <path d="M528 77A622 622 0 0 1 528 583" />
          <path d="M563 62A660 660 0 0 1 563 598" />
          <path d="M598 46A698 698 0 0 1 598 614" />
          <path d="M632 31A736 736 0 0 1 632 629" />
          <path d="M60 250Q118 330 60 410L0 410M60 250L0 250" />
          <path d="M1170 60h170v120h-170zM1190 60v120M1210 60v120M1230 60v120M1250 60v120M1270 60v120M1290 60v120M1310 60v120" />
          <path d="M850 590h190M850 560h190M880 560v30M920 560v30M960 560v30M1000 560v30" />
        </g>
        <g className="plan-doors">
          <path d="M780 470h-74a74 74 0 0 1 74 74" />
          <path d="M850 250v64a64 64 0 0 0 64 -64" />
          <path d="M1110 330h-60a60 60 0 0 0 60 60" />
          <path d="M1250 470v56a56 56 0 0 0 56 -56" />
          <path d="M0 560h70a70 70 0 0 1 -70 70" />
        </g>
        <g className="plan-glass">
          <path d="M180 -3h420M180 3h420M900 -3h360M900 3h360M1397 290v130M1403 290v130M1397 520v90M1403 520v90M200 657h400M200 663h400" />
        </g>
        <g className="plan-walls">
          <path pathLength="1" d="M180 0H0V560" />
          <path pathLength="1" d="M0 630V660H200" />
          <path pathLength="1" d="M600 660H1400V610" />
          <path pathLength="1" d="M1400 520V420" />
          <path pathLength="1" d="M1400 290V0H1260" />
          <path pathLength="1" d="M900 0H600" />
          <path pathLength="1" d="M780 0V470" />
          <path pathLength="1" d="M780 544V660" />
          <path pathLength="1" d="M780 250H850" />
          <path pathLength="1" d="M914 250H1400" />
          <path pathLength="1" d="M1110 250V330" />
          <path pathLength="1" d="M1110 390V660" />
          <path pathLength="1" d="M1110 470H1250" />
          <path pathLength="1" d="M1306 470H1400" />
        </g>
      </svg>{' '}
      <svg className="plan-tall" viewBox="-6 -6 712 1192" fill="none" aria-hidden="true">
        <g className="plan-thin">
          <path d="M365 96A440 440 0 0 1 365 324" />
          <path d="M402 86A478 478 0 0 1 402 334" />
          <path d="M438 76A516 516 0 0 1 438 344" />
          <path d="M475 67A554 554 0 0 1 475 353" />
          <path d="M512 57A592 592 0 0 1 512 363" />
          <path d="M549 47A630 630 0 0 1 549 373" />
          <path d="M585 37A668 668 0 0 1 585 383" />
          <path d="M50 150Q96 210 50 270H0M50 150H0" />
          <path d="M500 490h150v110h-150zM520 490v110M540 490v110M560 490v110M580 490v110M600 490v110M620 490v110" />
          <path d="M70 1120h180M70 1090h180M110 1090v30M150 1090v30M190 1090v30M230 1090v30" />
        </g>
        <g className="plan-doors">
          <path d="M430 420v70a70 70 0 0 0 70 -70" />
          <path d="M120 660v66a66 66 0 0 0 66 -66" />
          <path d="M380 760h-66a66 66 0 0 0 66 66" />
          <path d="M560 920v62a62 62 0 0 0 62 -62" />
          <path d="M0 330h66a66 66 0 0 1 -66 66" />
        </g>
        <g className="plan-glass">
          <path d="M160 -3h380M160 3h380M697 480v130M703 480v130M697 980v130M703 980v130M90 1177h200M90 1183h200" />
        </g>
        <g className="plan-walls">
          <path pathLength="1" d="M160 0H0V330" />
          <path pathLength="1" d="M0 396V1180H90" />
          <path pathLength="1" d="M290 1180H700V1110" />
          <path pathLength="1" d="M700 980V610" />
          <path pathLength="1" d="M700 480V0H540" />
          <path pathLength="1" d="M0 420H430" />
          <path pathLength="1" d="M500 420H700" />
          <path pathLength="1" d="M0 660H120" />
          <path pathLength="1" d="M186 660H700" />
          <path pathLength="1" d="M380 660V760" />
          <path pathLength="1" d="M380 826V1180" />
          <path pathLength="1" d="M380 920H560" />
          <path pathLength="1" d="M622 920H700" />
        </g>
      </svg>
    </>
  )
}
