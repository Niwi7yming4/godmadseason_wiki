/* Reader-facing move glosses. Keep original recognisable names and technical keys searchable. */
(() => {
  "use strict";
  const labels={
    "N1 Petal Flick":"彈瓣・壹","N2 Thorn Lash":"鞭棘・貳","N3 Closed Bud Latch":"合苞・參","N4 Rosette Rebound":"花盤回彈・肆","N5 Petal Garden Sweep":"掃花・伍",
    "Latch Follow":"扣棘追擊","Petal Evade":"花瓣閃避","Bud Snap":"花苞咬合","Delayed Bloom":"遲綻","Sunward Dash":"向陽突進","Thorn Handoff":"荊棘交接","Thorn Trellis":"荊棘花架","Thorn Parry Counter":"棘刺反擊",
    "Wide Chomp":"張顎橫咬","Scale Fling":"甩鱗","Bite Drag":"咬拖","Gluttony Bite":"暴食之咬","Throat Chew":"噬喉","Dash Bite":"奔襲啃咬",
    "Wing Backbeat":"振翼回擊","Gift Push":"推贈","Year Pull":"引歲","Life Arc":"生之弧","Tail Hook":"尾鉤","Scarab Swarm Counter":"聖甲蟲群反擊",
    "Heavy Chop II":"重鍘・貳","Guillotine Clamp":"鍘刀合鉗","Plaque Whip":"揮牌如鞭","Split Chop":"雙刃分鍘","Hand Yank":"鬼手回扯","Heavy Chop":"重鍘","Dash Ram":"疾衝撞擊","Air Guillotine":"空中鍘",
    lib_flame_moths:"燈火引蛾",lib_lantern_rain:"燈雨",lib_rapier_lances:"刺劍連突",lib_waltz_crossroad:"岔路迴舞",
    duel_pierce:"刺劍穿心",duel_flick:"刺劍輕挑",duel_skewer:"刺劍貫穿",pendulum_arc:"提燈弧掃",pendulum_yank:"提燈回扯",pendulum_flail:"提燈掄擊",crossroad_cut:"岔路切斬",crossroad_flash:"岔路閃",crossroad_detonate:"岔路引爆",
    lib_balance_scales:"天秤",lib_fusion_king:"雙王合一",lib_horus_sun:"荷魯斯陽輪",lib_seth_jackal:"賽特胡狼",
    dual_horus_cut:"荷魯斯斬",dual_seth_bite:"賽特咬擊",dual_cross_heavy:"交叉重斬",twin_whirl:"雙刃迴舞",twin_vortex:"雙刃渦流",twin_slam:"雙刃猛擊",scale_split:"分衡",scale_parry:"天秤招架",scale_judgment:"天秤審判",dune_flick:"揚沙",fang_rend:"獠牙撕裂",jackal_maul:"胡狼撲咬",sand_evade:"沙遁閃身",sand_lunge:"沙中突刺",sand_bite:"沙咬",sand_charge:"沙中衝鋒",sand_counter:"流沙反擊",desert_verdict:"沙漠裁決",
    lib_asura:"阿修羅",lib_dancer:"舞者",lib_skull:"顱骨",lib_tendril:"蔓鬚",r2_skull_whip:"顱骨鞭",r3_mahakali_maw:"大迦梨吞噬",r_dancer_reap:"舞者收割",slide_lunge:"滑行突刺",
    "Divine Ultimate: Norns Thread Causal Web":"終式・因果之網","Norns: Fate Puppet Seizure":"命偶牽引","Norns: World Loom Unfurl":"世界織機展開","Norns: Causal Web Verdict":"因果之網・裁決","Norns: Thread Ash Return":"灰線歸還",
    lib_coil_snare:"盤蛇纏縛",lib_hydra_guard:"八岐守勢",lib_kusanagi:"草薙",lib_latch_tear:"鎖咬撕裂",r2_fang_drag:"毒牙拖行",r3_hydra_crush:"八岐壓碎",r_scale_snap:"鱗甲咬合",slide_fang:"滑行出牙",orochi_slide:"大蛇滑行",
    "Avici Guillotine Execute":"寄生斧・鍘落","Chain Slip":"滑鏈",
    "L1 Feather Cut":"羽切・壹","L2 Rising Plume":"挑羽・貳","L3 Fan Sweep":"扇掃・參","R Fan Guard":"扇面防守","Hold R Fan Press":"蓄力壓扇",
    lib_mercy:"慈悲",lib_punish:"懲戒",lib_wing:"翼展",r2_punish_cleave:"懲戒劈斬",r3_gavel_drop:"落槌",r_mercy_feint:"慈悲佯攻",twin_cross_sweep:"交叉橫掃",twin_wing_parry:"雙翼招架",twin_verdict_slam:"雙刃裁決",rev_rend:"反握撕裂",rev_shear:"反握剪切",rev_guillotine:"反握落鍘",halo_feint:"光環佯攻",halo_feather_volley:"羽箭齊射",halo_dive_cross:"俯衝交斬",slide_scissor:"滑行剪切",
    lib_jade:"玉鈴",lib_thunder:"雷鳴",lib_tongue:"鈴舌",r2_cord_whirl:"繞繩",r3_tongue_toll:"鈴舌震鳴",r_chime_step:"響鈴步",cord_chime_sweep:"繩鈴橫掃",cord_jade_parry:"玉鈴招架",cord_grand_toll:"洪鐘",mouth_tongue_lash:"鈴舌鞭擊",mouth_snatch:"鈴口攫取",mouth_devour_slam:"吞噬墜擊",whirl_arc:"迴旋弧掃",whirl_talisman_cast:"旋身擲符",whirl_thunder_drop:"落雷",slide_toll:"滑行振鈴",
    lib_lower:"下屍",lib_middle:"中屍",lib_upper:"上屍",level_edge_sweep:"平刃掃",level_wood_guard:"橫木守勢",level_three_seal:"三封",silk_flick:"彈絲",silk_snare_yank:"纏絲回扯",silk_cocoon_rend:"裂繭",crest_mist_delay:"蟲霧遲發",crest_worm_fling:"甩蟲",crest_triple_fall:"三重墜擊","charge.tiers[0].move":"三屍牽絲","charge.tiers[1].move":"蟲首破地",
    lib_orbit:"鏡輪回轉",lib_refract:"鏡面折光",lib_sun:"日輪",
    n3_kasumi:"霞斬・參",n4_gyaku:"逆斬・肆",evade:"閃身",grab:"擒拿",sheath_throw:"擲鞘",snake_pull:"蛇身回牽",r1_deliver:"送刃",swallow_neck:"吞頸",maggot_pull:"蛆群牽引",bone_throw:"擲骨",bone_ankle:"鎖踝",bone_net:"骨網",lib_thousand:"千重",tide_wave:"浪湧",pool_lift:"泉湧上挑",lib_sea:"黃泉之海",snake_swing:"蛇身橫掃",snake_rush:"蛇身突進",lib_snake:"蛇舞",iai_draw:"居合拔刀",delay_cut:"遲斬",sheath_chain:"刀鞘連擊",lib_issen:"一閃",r2_haul:"拖拽",r3_throat:"噬喉",gyaku_upcut:"逆刃上挑",iai_flash:"居合一閃",air_jodan:"空中上段",air_land:"落地",n5_jodan:"上段・伍"
  };
  for(let i=1;i<=4;i++)for(const [op,s] of [["Sever","斷線"],["Draw","引線"]])labels["Norns Beat "+i+": "+op]=s+"・"+"壹貳參肆"[i-1];
  const styles={stem:"花莖",choke:"短握",reverse:"反握",mane:"鬃毛",jaw_lock:"鎖顎",scale_sling:"甩鱗",scepter:"權杖",reverse_hook:"反鉤",wing_prayer:"翼禱",chain_tail:"鏈尾",iron_hilt:"鐵柄",axle_choke:"握軸",ward:"守",maw:"吞",gong:"鳴鑼",crossroad:"岔路",twin:"雙持",forward:"正握",coil:"盤繞",spear:"持矛",wood_level:"平木",silk_draw:"引絲",worm_crest:"蟲冠",palm_cradle:"掌托",empty_orbit:"空軌",halo_rim:"環緣",yata_refract:"八咫折光",amano_iwato:"天岩戶",fukuro_bellows:"風袋",tengu_typhoon:"天狗暴風",byakko_pounce:"白虎撲擊",kyubi_bonfire:"九尾篝火",verdandi_ruler:"薇兒丹蒂之尺",skuld_deathweb:"詩寇蒂死網",tomoe_dynamo:"巴紋發電",ikazuchi_fist:"雷拳",maggot:"蛆群"};
  const pretty=v=>Object.hasOwn(labels,v)?labels[v]:v;
  const when=v=>v?.replace(/(流派|握法) ([a-z_]+)/g,(_,kind,k)=>kind+"・"+(styles[k]||k));
  window.GmsMoves={pretty,when};
})();
