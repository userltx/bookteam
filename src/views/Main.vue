<template>  
<div class="main">
    <Top/>
</div>

</template>

<script>
import Top from '@/components/top.vue'
import { useStore } from 'vuex'

export default {
    components: {
        Top,
    }
}
</script>

<style lang='scss'>
.app {
    display: inline;
}
.main {
    margin-left: 129px;
    padding: 0 40px 0 20px;
}
.plus {
    margin:0px 40px 0px 60px; 
    position: relative;
    border-radius: 50%;
    padding: 0px 9px;
    background: #F0F4FF;
    font-weight: 700;
    cursor: pointer;
        }
</style>