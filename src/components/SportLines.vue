<script setup>
defineProps({
  // Id of a sport from data/sports.js
  sport: { type: String, required: true },
})
</script>

<template>
  <svg v-if="sport === 'foot'" class="sport-lines" viewBox="0 0 350 196" aria-hidden="true">
    <g class="sport-lines__group">
      <g transform="translate(175 98) scale(.88) translate(-175 -98)">
      <rect x="10" y="10" width="330" height="176" rx="0">
      </rect>
      <line x1="175" y1="10" x2="175" y2="186">
      </line>
      <circle cx="175" cy="98" r="30">
      </circle>
      <circle cx="175" cy="98" r="2">
      </circle>
      <rect x="10" y="50" width="50" height="96" rx="0">
      </rect>
      <rect x="10" y="74" width="18" height="48" rx="0">
      </rect>
      <path d="M60 80A24 24 0 0 1 60 116">
      </path>
      <rect x="290" y="50" width="50" height="96" rx="0">
      </rect>
      <rect x="322" y="74" width="18" height="48" rx="0">
      </rect>
      <path d="M290 80A24 24 0 0 0 290 116">
      </path>
      <path d="M10 18A8 8 0 0 0 18 10M332 10A8 8 0 0 0 340 18M340 178A8 8 0 0 0 332 186M18 186A8 8 0 0 0 10 178">
      </path>
      </g>
    </g>
  </svg>
  <svg v-else-if="sport === 'rugby'" class="sport-lines" viewBox="0 0 350 196" aria-hidden="true">
    <g class="sport-lines__group">
      <g transform="translate(175 98) scale(.88) translate(-175 -98)">
      <rect x="10" y="10" width="330" height="176" rx="0">
      </rect>
      <line x1="40" y1="10" x2="40" y2="186">
      </line>
      <line x1="310" y1="10" x2="310" y2="186">
      </line>
      <line x1="175" y1="10" x2="175" y2="186">
      </line>
      <line x1="104" y1="10" x2="104" y2="186">
      </line>
      <line x1="246" y1="10" x2="246" y2="186">
      </line>
      <line x1="146" y1="10" x2="146" y2="186" stroke-dasharray="7 7">
      </line>
      <line x1="204" y1="10" x2="204" y2="186" stroke-dasharray="7 7">
      </line>
      <line x1="56" y1="10" x2="56" y2="186" stroke-dasharray="3 14">
      </line>
      <line x1="294" y1="10" x2="294" y2="186" stroke-dasharray="3 14">
      </line>
      <path d="M31 86H49M31 110H49M40 86V110">
      </path>
      <path d="M301 86H319M301 110H319M310 86V110">
      </path>
      </g>
    </g>
  </svg>
  <svg v-else-if="sport === 'auto'" class="sport-lines" viewBox="0 0 350 196" aria-hidden="true">
    <g class="sport-lines__group">
      <g transform="translate(175 98) scale(.88) translate(-175 -98)">
      <path d="M70 170H250C292 170 326 160 326 132C326 108 300 110 276 100C252 90 262 70 292 62C322 54 326 20 292 20C262 20 250 44 222 44C190 44 196 18 160 18H96C62 18 70 58 104 62C140 66 160 82 140 100C120 118 92 92 62 90C26 88 20 112 24 138C28 160 46 170 70 170Z" class="sport-lines__edge" stroke-linejoin="round">
      </path>
      <path d="M70 170H250C292 170 326 160 326 132C326 108 300 110 276 100C252 90 262 70 292 62C322 54 326 20 292 20C262 20 250 44 222 44C190 44 196 18 160 18H96C62 18 70 58 104 62C140 66 160 82 140 100C120 118 92 92 62 90C26 88 20 112 24 138C28 160 46 170 70 170Z" class="sport-lines__asphalt" stroke-linejoin="round">
      </path>
      <path d="M150 160V180M158 160V180">
      </path>
      </g>
    </g>
  </svg>
  <svg v-else class="sport-lines" aria-hidden="true">
    <g class="sport-lines__group">
      <svg x="0" y="0" width="50%" height="50%" viewBox="-14 -11 203 120">
      <rect x="10" y="9" width="155" height="80" rx="0">
      </rect>
      <line x1="87.5" y1="9" x2="87.5" y2="89">
      </line>
      <circle cx="87.5" cy="49" r="13">
      </circle>
      <rect x="10" y="36" width="30" height="26" rx="0">
      </rect>
      <path d="M40 36A13 13 0 0 1 40 62">
      </path>
      <path d="M10 15H28A38 34 0 0 1 28 83H10">
      </path>
      <rect x="135" y="36" width="30" height="26" rx="0">
      </rect>
      <path d="M135 36A13 13 0 0 0 135 62">
      </path>
      <path d="M165 15H147A38 34 0 0 0 147 83H165">
      </path>
      </svg>
      <svg x="50%" y="0" width="50%" height="50%" viewBox="-14 -11 203 120">
      <rect x="10" y="9" width="155" height="80" rx="0">
      </rect>
      <line x1="28" y1="9" x2="28" y2="89">
      </line>
      <line x1="40" y1="9" x2="40" y2="89">
      </line>
      <line x1="52" y1="9" x2="52" y2="89">
      </line>
      <line x1="64" y1="9" x2="64" y2="89">
      </line>
      <line x1="76" y1="9" x2="76" y2="89">
      </line>
      <line x1="88" y1="9" x2="88" y2="89">
      </line>
      <line x1="100" y1="9" x2="100" y2="89">
      </line>
      <line x1="112" y1="9" x2="112" y2="89">
      </line>
      <line x1="124" y1="9" x2="124" y2="89">
      </line>
      <line x1="136" y1="9" x2="136" y2="89">
      </line>
      <line x1="147" y1="9" x2="147" y2="89">
      </line>
      <line x1="44" y1="36" x2="48" y2="36">
      </line>
      <line x1="44" y1="62" x2="48" y2="62">
      </line>
      <line x1="56" y1="36" x2="60" y2="36">
      </line>
      <line x1="56" y1="62" x2="60" y2="62">
      </line>
      <line x1="68" y1="36" x2="72" y2="36">
      </line>
      <line x1="68" y1="62" x2="72" y2="62">
      </line>
      <line x1="80" y1="36" x2="84" y2="36">
      </line>
      <line x1="80" y1="62" x2="84" y2="62">
      </line>
      <line x1="92" y1="36" x2="96" y2="36">
      </line>
      <line x1="92" y1="62" x2="96" y2="62">
      </line>
      <line x1="104" y1="36" x2="108" y2="36">
      </line>
      <line x1="104" y1="62" x2="108" y2="62">
      </line>
      <line x1="116" y1="36" x2="120" y2="36">
      </line>
      <line x1="116" y1="62" x2="120" y2="62">
      </line>
      <line x1="128" y1="36" x2="132" y2="36">
      </line>
      <line x1="128" y1="62" x2="132" y2="62">
      </line>
      </svg>
      <svg x="0" y="50%" width="50%" height="50%" viewBox="-14 -11 203 120">
      <rect x="10" y="9" width="155" height="80" rx="28">
      </rect>
      <line x1="87.5" y1="9" x2="87.5" y2="89">
      </line>
      <line x1="64" y1="9" x2="64" y2="89">
      </line>
      <line x1="111" y1="9" x2="111" y2="89">
      </line>
      <line x1="22" y1="14" x2="22" y2="84">
      </line>
      <line x1="153" y1="14" x2="153" y2="84">
      </line>
      <circle cx="87.5" cy="49" r="13">
      </circle>
      <circle cx="42" cy="29" r="11">
      </circle>
      <circle cx="42" cy="69" r="11">
      </circle>
      <circle cx="133" cy="29" r="11">
      </circle>
      <circle cx="133" cy="69" r="11">
      </circle>
      <path d="M22 42A7 7 0 0 1 22 56M153 42A7 7 0 0 0 153 56">
      </path>
      </svg>
      <svg x="50%" y="50%" width="50%" height="50%" viewBox="-14 -11 203 120">
      <path d="M87.5 90L22 26A92 92 0 0 1 153 26Z">
      </path>
      <path d="M48 52A52 52 0 0 1 127 52">
      </path>
      <path d="M87.5 86L112 62L87.5 38L63 62Z">
      </path>
      <circle cx="87.5" cy="62" r="6">
      </circle>
      <rect x="84.5" y="83" width="6" height="6" transform="rotate(45 87.5 86)">
      </rect>
      <rect x="109" y="59" width="6" height="6" transform="rotate(45 112 62)">
      </rect>
      <rect x="84.5" y="35" width="6" height="6" transform="rotate(45 87.5 38)">
      </rect>
      <rect x="60" y="59" width="6" height="6" transform="rotate(45 63 62)">
      </rect>
      </svg>
      <line x1="50%" y1="0" x2="50%" y2="100%" class="sport-lines__divider">
      </line>
      <line x1="0" y1="50%" x2="100%" y2="50%" class="sport-lines__divider">
      </line>
    </g>
  </svg>
</template>

<style lang="scss" scoped>
.sport-lines {
  width: 100%;
  height: 100%;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.6;

  // Opacity sits on the group so that crossing lines do not add up
  &__group {
    opacity: 0.26;
  }

  // The track is a thick stroke hollowed by a second one in the card color
  &__edge {
    stroke-width: 11;
    stroke-linejoin: round;
  }

  &__asphalt {
    stroke: var(--league-bg);
    stroke-width: 7;
    stroke-linejoin: round;
  }

  &__divider {
    stroke-width: 3;
  }
}
</style>
