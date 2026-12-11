import struct,zlib,math,os
def png(path,n,mask=False):
    rows=[]
    for y in range(n):
        row=bytearray()
        for x in range(n):
            u=x/n;v=y/n
            c=(21,52,72)
            if (u-.5)**2+(v-.23)**2 < .052**2:c=(121,207,192)
            if .20<=u<=.80 and .37+(abs(u-.5)*-.10)<=v<=.75+abs(u-.5)*-.08:
                c=(246,239,218)
                if abs(u-.5)<.012:c=(40,113,104)
                if .245<u<.455 or .545<u<.755:
                    if any(abs(v-l)<.008 for l in [.49,.57,.65]):c=(86,154,142)
            row.extend(c)
        rows.append(b'\0'+row)
    def chunk(t,d):return struct.pack('!I',len(d))+t+d+struct.pack('!I',zlib.crc32(t+d)&0xffffffff)
    open(path,'wb').write(b'\x89PNG\r\n\x1a\n'+chunk(b'IHDR',struct.pack('!2I5B',n,n,8,2,0,0,0))+chunk(b'IDAT',zlib.compress(b''.join(rows),9))+chunk(b'IEND',b''))
png('icon-192.png',192)
png('icon-512.png',512)
png('icon-maskable.png',512,True)

