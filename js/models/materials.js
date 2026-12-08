// pelican-bike | materials
(function (PB) {
  'use strict';
  PB.modules.materials = function (ctx) {
    const { mat } = ctx;
    const ivory=mat(0xf7f1df,.75),warm=mat(0xe9dcc4,.74),white=mat(0xfffbef,.67),feather=mat(0xece4d1,.85),dark=mat(0x343c41,.77),dark2=mat(0x5a6266,.78),bill=mat(0xe7ad63,.61),billLight=mat(0xf3d08d,.57),pouch=mat(0xdca45e,.72),beakEdge=mat(0x9d724c,.8),eyeWhite=mat(0xfff5e7,.32),eyeBlack=mat(0x141f27,.21),iris=mat(0xb68c49,.43),feetMat=mat(0xa5917b,.73);
    const frameMat=mat(0xd7492b,.32,.30),frameHighlight=mat(0xf7a347,.38,.18),rubber=mat(0x182229,.92),rimMat=mat(0xb5c7c8,.24,.78),steel=mat(0x74878e,.36,.73),seatMat=mat(0x27323a,.76),gripMat=mat(0x302c29,.87),leather=mat(0x9b5d38,.8),chainMat=mat(0x4c5354,.65,.5);
    Object.assign(ctx, { ivory, warm, white, feather, dark, dark2, bill, billLight, pouch, beakEdge, eyeWhite, eyeBlack, iris, feetMat, frameMat, frameHighlight, rubber, rimMat, steel, seatMat, gripMat, leather, chainMat });
  };
})(window.PelicanBike);
