# Credits

- three.js (MIT) https://threejs.org
- Vite (MIT)
- 이후 추가되는 에셋(모델, 음악, 효과음, 이펙트)은 사용 시점에 이 파일에 출처와 라이선스를 기록합니다.

## Scanned props (wild-fields-1648-ko)
Models and textures in `public/wf/` come from https://github.com/sigco3111/wild-fields-1648-ko (MIT, fork of 0xInsiderhq/wild-fields-1648, MIT). The assets themselves are from Poly Haven under CC0: boulder_01, namaqualand_boulder_02, rock_07, rock_moss_set_01/02, stone_01, tree_stump_01/02, dead_tree_trunk, shrub_02, fern_02, cannon_01, wooden_barrels_01, wine_barrel_01, wooden_crate_01/02, wooden_bucket_01, wicker_basket_01, spinning_wheel_01, wooden_ladder. Building catalog textures: planks_diff, plaster_diff, stone_diff, thatch_diff. Wild Fields MIT license: Copyright the original authors (see that repository's LICENSE).

## Resident figures (wild-fields-1648-ko code)
`src/gfx/wfpeople.ts` is ported from `src/r_units.js` of https://github.com/sigco3111/wild-fields-1648-ko (MIT; fork of 0xInsiderhq/wild-fields-1648, MIT): modelled body parts with vertex-painted tint masks, the cloth shader, the two-bone IK rig, and the chop/pick/sickle/hammer/walk/idle animation. Adapted here for three r170 and Villagium's simulation (role looks, colour handling, action mapping).

## Inspiration (no code or assets copied)
- Time-of-day palette and ground-cover density ideas were informed by VIBEVILLE Remake by MakerJackie (MIT, https://github.com/makerjackie/vibeville-remake), itself an unofficial remake of VIBEVILLE by Danny Postma. No code, images or reference frames from either project are included in Villagium.
