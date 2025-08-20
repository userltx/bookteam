<template>
  <input :value='modelValue' @input='updateInput' class='input'>
</template>

<script>
import { computed, ref, watch } from 'vue'
export default {
  props: ['modelValue'],
  name: 'MyInput',
  setup(props, {emit}) {
    const myInput = ref(null)
    const updateInput = (event) => {
      emit('update:modelValue', event.target.value)
    }
    // const inputFocus = computed(() => {
    //   if (props.isFocus) {
    //     myInput.value.focus()
    //     console.log('test123')
    //   }
      
    // })
    return {
      updateInput,
      myInput
    }
  }

}
</script>

<style lang='scss'>
@import '@/styles/index';

</style>