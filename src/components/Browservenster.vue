<template>
  <div class="browser">
    <div class="browser__balk">
      <span class="browser__knoppen" aria-hidden="true"><i></i><i></i><i></i></span>
      <span class="browser__adres">{{ adres }}</span>
    </div>
    <slot/>
  </div>
</template>

<script>
export default {
  name: 'Browservenster',
  props: {adres: {type: String, required: true}},
};
</script>

<style scoped>
.browser { overflow: hidden; border: 1px solid var(--lijn); border-radius: .75rem; background: #17203f; color: #fff; }
.browser__balk { display: flex; align-items: center; gap: 1rem; padding: .55rem .9rem; }
.browser__knoppen { display: flex; gap: .4rem; }
.browser__knoppen i { width: .6rem; height: .6rem; border-radius: 50%; background: #4a5a8f; }
.browser__adres {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  padding: .2rem .8rem;
  border-radius: .35rem;
  background: var(--zwart);
  font-family: var(--code);
  font-size: .8125rem;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
